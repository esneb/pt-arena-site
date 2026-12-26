/* Shows one phone's picture straight from the receiver on this computer (MediaMTX, WHEP), about as live as it gets and
   before YouTube has it. Used by the desk's previews and by monitor.html. It links again by itself until stopped. */
window.ptWhep = (url, video, say = () => {}) => {
  let pc = null, dead = false, timer = 0;
  const later = ms => { clearTimeout(timer); if (!dead) timer = setTimeout(open, ms); };
  const drop = () => { const p = pc; pc = null; try { p?.close(); } catch (e) {} };
  async function open() {
    drop(); say('wait');
    const me = pc = new RTCPeerConnection();
    me.addTransceiver('video', { direction: 'recvonly' });
    me.addTransceiver('audio', { direction: 'recvonly' });
    const got = new MediaStream();
    me.ontrack = e => { got.addTrack(e.track); if (video.srcObject !== got) video.srcObject = got; video.play().catch(() => {}); };
    me.onconnectionstatechange = () => {
      if (me !== pc) return;
      const s = me.connectionState;
      if (s === 'connected') say('on');
      else if (s === 'failed' || s === 'disconnected' || s === 'closed') { say('lost'); later(1500); }
    };
    try {
      await me.setLocalDescription(await me.createOffer());
      await new Promise(ok => { if (me.iceGatheringState === 'complete') return ok(); const t = setTimeout(ok, 1500); me.onicegatheringstatechange = () => { if (me.iceGatheringState === 'complete') { clearTimeout(t); ok(); } }; });
      const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/sdp' }, body: me.localDescription.sdp });
      if (!r.ok) throw Error(r.status);
      const sdp = await r.text();
      if (me === pc) await me.setRemoteDescription({ type: 'answer', sdp });
    } catch (e) { if (me === pc) { say('lost'); later(2500); } }
  }
  open();
  return () => { dead = true; clearTimeout(timer); drop(); video.srcObject = null; };
};
