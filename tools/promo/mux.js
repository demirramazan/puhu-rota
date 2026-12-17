/* Basit MP4 yazıcı: H.264 (avcC) + AAC, parçasız (her örnek kendi parçası).
   video: {w,h,ts,delta,desc,samples:[{data,key}]}  audio: {rate,ch,desc,samples:[{data}]} (her AAC çerçevesi 1024 örnek) */
(function () {
  "use strict";
  const u32 = n => [(n >>> 24) & 255, (n >>> 16) & 255, (n >>> 8) & 255, n & 255];
  const u16 = n => [(n >> 8) & 255, n & 255];
  const str = s => [...s].map(c => c.charCodeAt(0));
  const zeros = n => new Array(n).fill(0);
  function flat(parts) {
    let len = 0; const arr = [];
    for (const p of parts) { const a = p instanceof Uint8Array ? p : Uint8Array.from(p); arr.push(a); len += a.length; }
    const out = new Uint8Array(len); let o = 0; for (const a of arr) { out.set(a, o); o += a.length; } return out;
  }
  const box = (type, ...parts) => { const body = flat(parts); return flat([u32(8 + body.length), str(type), body]); };
  const full = (type, v, flags, ...parts) => box(type, [v, (flags >> 16) & 255, (flags >> 8) & 255, flags & 255], ...parts);
  const MATRIX = [].concat(u32(0x10000), u32(0), u32(0), u32(0), u32(0x10000), u32(0), u32(0), u32(0), u32(0x40000000));

  function stts(n, delta) { return full("stts", 0, 0, u32(1), u32(n), u32(delta)); }
  function stsz(samples) { const a = [u32(0), u32(samples.length)]; for (const s of samples) a.push(u32(s.data.length)); return full("stsz", 0, 0, ...a); }
  function stsc() { return full("stsc", 0, 0, u32(1), u32(1), u32(1), u32(1)); }
  function stco(offs) { const a = [u32(offs.length)]; for (const o of offs) a.push(u32(o)); return full("stco", 0, 0, ...a); }
  const dinf = () => box("dinf", full("dref", 0, 0, u32(1), full("url ", 0, 1)));
  function hdlr(t, name) { return full("hdlr", 0, 0, u32(0), str(t), zeros(12), str(name), [0]); }
  function mdhd(ts, dur) { return full("mdhd", 0, 0, u32(0), u32(0), u32(ts), u32(dur), u16(0x55c4), u16(0)); }
  function tkhd(id, dur, audio, w, h) { return full("tkhd", 0, 3, u32(0), u32(0), u32(id), u32(0), u32(dur), zeros(8), u16(0), u16(0), u16(audio ? 0x100 : 0), u16(0), MATRIX, u32((w || 0) * 65536), u32((h || 0) * 65536)); }
  function desc(tag, body) { return [tag, body.length].concat(body); }

  window.muxMP4 = function (video, audio) {
    const ftyp = box("ftyp", str("isom"), u32(0x200), str("isom"), str("iso2"), str("avc1"), str("mp41"));
    // moov dosyanın başında (hızlı başlatma): önce boyutunu ölç, sonra gerçek konumlarla yeniden yaz
    function layout(base) {
      let off = base; const vOff = [], aOff = [];
      for (const s of video.samples) { vOff.push(off); off += s.data.length; }
      for (const s of audio.samples) { aOff.push(off); off += s.data.length; }
      return { vOff, aOff, end: off };
    }
    const probe = buildMoov(layout(0));
    const L = layout(ftyp.length + probe.length + 8), moov = buildMoov(L);
    const parts = video.samples.map(x => x.data).concat(audio.samples.map(x => x.data));
    const mdatHead = flat([u32(L.end - ftyp.length - moov.length), str("mdat")]);
    return new Blob([ftyp, moov, mdatHead, ...parts], { type: "video/mp4" });
  function buildMoov({ vOff, aOff }) {

    const vDur = video.samples.length * video.delta, vSec = vDur / video.ts;
    const aDur = audio.samples.length * 1024, aSec = aDur / audio.rate;
    const mvDur = Math.round(Math.max(vSec, aSec) * 1000);
    const keys = []; video.samples.forEach((s, i) => { if (s.key) keys.push(u32(i + 1)); });

    const avc1 = box("avc1", zeros(6), u16(1), u16(0), u16(0), zeros(12), u16(video.w), u16(video.h), u32(0x480000), u32(0x480000), u32(0), u16(1), zeros(32), u16(0x18), u16(0xffff), box("avcC", video.desc));
    const vTrak = box("trak", tkhd(1, Math.round(vSec * 1000), false, video.w, video.h),
      box("mdia", mdhd(video.ts, vDur), hdlr("vide", "VideoHandler"),
        box("minf", full("vmhd", 0, 1, zeros(8)), dinf(),
          box("stbl", full("stsd", 0, 0, u32(1), avc1), stts(video.samples.length, video.delta), full("stss", 0, 0, u32(keys.length), ...keys), stsc(), stsz(video.samples), stco(vOff)))));

    const asc = Array.from(audio.desc);
    const dcd = desc(4, [0x40, 0x15, 0, 0, 0].concat(u32(256000), u32(192000), desc(5, asc)));
    const esd = desc(3, u16(1).concat([0], dcd, desc(6, [2])));
    const mp4a = box("mp4a", zeros(6), u16(1), zeros(8), u16(audio.ch), u16(16), u16(0), u16(0), u32(audio.rate * 65536), full("esds", 0, 0, esd));
    const aTrak = box("trak", tkhd(2, Math.round(aSec * 1000), true),
      box("mdia", mdhd(audio.rate, aDur), hdlr("soun", "SoundHandler"),
        box("minf", full("smhd", 0, 0, u16(0), u16(0)), dinf(),
          box("stbl", full("stsd", 0, 0, u32(1), mp4a), stts(audio.samples.length, 1024), stsc(), stsz(audio.samples), stco(aOff)))));

    const mvhd = full("mvhd", 0, 0, u32(0), u32(0), u32(1000), u32(mvDur), u32(0x10000), u16(0x100), zeros(10), MATRIX, zeros(24), u32(3));
    return box("moov", mvhd, vTrak, aTrak);
  }
  };
})();
