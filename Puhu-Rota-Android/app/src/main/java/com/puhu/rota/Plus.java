package com.puhu.rota;

import android.app.Activity;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONObject;

import java.util.Collections;
import java.util.List;

/**
 * Puhu Rota Plus: tek seferlik uygulama içi ürün ("rota_plus", Play Console › Ürünler › Uygulama içi ürünler).
 * Sonuçlar web tarafına window.onBilling({type, ...}) ile bildirilir:
 *   ready · product {price} · noproduct · owned {order} · pending · none · cancel · error {msg}
 * Not: Satın alma 3 gün içinde onaylanmazsa (acknowledge) Google otomatik iade eder; burada hemen onaylanır.
 */
final class Plus implements PurchasesUpdatedListener {
    static final String PRODUCT = "rota_plus";

    interface Js { void call(String js); }

    private final Activity act;
    private final Js js;
    private BillingClient bc;
    private ProductDetails details;

    Plus(Activity act, Js js) { this.act = act; this.js = js; }

    /** Bağlanır; hazır olunca fiyatı ister ve önceki satın alımları geri yükler. */
    void connect() {
        if (bc == null) {
            bc = BillingClient.newBuilder(act)
                    .setListener(this)
                    .enablePendingPurchases(PendingPurchasesParams.newBuilder().enableOneTimeProducts().build())
                    .build();
        }
        if (bc.isReady()) { products(); restore(); return; }
        bc.startConnection(new BillingClientStateListener() {
            @Override public void onBillingSetupFinished(BillingResult r) {
                if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) { send("ready", null, null); products(); restore(); }
                else send("error", "msg", "Google Play ödeme hizmeti kullanılamıyor (" + r.getResponseCode() + ")");
            }
            @Override public void onBillingServiceDisconnected() { /* bir sonraki işlemde yeniden bağlanılır */ }
        });
    }

    private void products() {
        QueryProductDetailsParams p = QueryProductDetailsParams.newBuilder().setProductList(Collections.singletonList(
                QueryProductDetailsParams.Product.newBuilder().setProductId(PRODUCT).setProductType(BillingClient.ProductType.INAPP).build())).build();
        bc.queryProductDetailsAsync(p, (r, res) -> {
            List<ProductDetails> list = res == null ? null : res.getProductDetailsList();
            if (r.getResponseCode() != BillingClient.BillingResponseCode.OK || list == null || list.isEmpty()) { send("noproduct", null, null); return; }
            details = list.get(0);
            ProductDetails.OneTimePurchaseOfferDetails o = details.getOneTimePurchaseOfferDetails();
            send("product", "price", o != null ? o.getFormattedPrice() : "");
        });
    }

    void restore() {
        if (bc == null || !bc.isReady()) { connect(); return; }
        bc.queryPurchasesAsync(QueryPurchasesParams.newBuilder().setProductType(BillingClient.ProductType.INAPP).build(),
                (r, list) -> { if (r.getResponseCode() == BillingClient.BillingResponseCode.OK) handle(list, true); });
    }

    void buy() {
        if (bc == null || !bc.isReady() || details == null) { send("error", "msg", "Ürün bilgisi henüz alınamadı, biraz sonra tekrar deneyin"); connect(); return; }
        BillingFlowParams f = BillingFlowParams.newBuilder().setProductDetailsParamsList(Collections.singletonList(
                BillingFlowParams.ProductDetailsParams.newBuilder().setProductDetails(details).build())).build();
        act.runOnUiThread(() -> {
            BillingResult r = bc.launchBillingFlow(act, f);
            if (r.getResponseCode() == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) restore();
            else if (r.getResponseCode() != BillingClient.BillingResponseCode.OK) send("error", "msg", "Ödeme ekranı açılamadı (" + r.getResponseCode() + ")");
        });
    }

    @Override public void onPurchasesUpdated(BillingResult r, List<Purchase> list) {
        int c = r.getResponseCode();
        if (c == BillingClient.BillingResponseCode.OK) handle(list, false);
        else if (c == BillingClient.BillingResponseCode.USER_CANCELED) send("cancel", null, null);
        else if (c == BillingClient.BillingResponseCode.ITEM_ALREADY_OWNED) restore();
        else send("error", "msg", "Satın alma tamamlanamadı (" + c + ")");
    }

    private void handle(List<Purchase> list, boolean restoring) {
        boolean owned = false, pending = false;
        if (list != null) for (Purchase p : list) {
            if (!p.getProducts().contains(PRODUCT)) continue;
            if (p.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                owned = true;
                if (!p.isAcknowledged()) bc.acknowledgePurchase(AcknowledgePurchaseParams.newBuilder().setPurchaseToken(p.getPurchaseToken()).build(), ar -> { });
                send("owned", "order", p.getOrderId() == null ? "" : p.getOrderId());
            } else if (p.getPurchaseState() == Purchase.PurchaseState.PENDING) pending = true;
        }
        if (!owned && pending) send("pending", null, null);
        else if (!owned && restoring) send("none", null, null);
    }

    void end() { if (bc != null) bc.endConnection(); }

    private void send(String type, String key, String val) {
        try {
            JSONObject o = new JSONObject(); o.put("type", type); if (key != null) o.put(key, val);
            js.call("window.onBilling&&onBilling(" + o + ")");
        } catch (Exception ignored) { }
    }
}
