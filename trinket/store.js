// SQUID'S TRINKET ARCHIVE — connects the shop pages to opkikk.uk's private /api.
// Gives the pages the same claude.use('db' | 'assets' | 'downloads') shape they were written for.
// Everything lives in D1 collections tk_* that only the owner (ADMIN_KEY) can read or write.
(() => {
  const ls = {
    get: k => { try { return localStorage.getItem(k) } catch (e) { return null } },
    set: (k, v) => { try { localStorage.setItem(k, v) } catch (e) {} },
    del: k => { try { localStorage.removeItem(k) } catch (e) {} }
  };
  // same owner key the main SQUID☆STAR site uses (?admin=... sets it)
  {
    const q = new URLSearchParams(location.search);
    if (q.has('admin')) { ls.set('sq_admin', q.get('admin')); q.delete('admin'); history.replaceState(null, '', location.pathname + (q.toString() ? '?' + q : '') + location.hash) }
    if (q.has('logout')) { ls.del('tk_key'); history.replaceState(null, '', location.pathname + location.hash) }
  }
  const key = () => ls.get('sq_admin') || '';
  const tkKey = () => ls.get('tk_key') || '';
  async function api(path, opt = {}) {
    const r = await fetch('/api/' + path, Object.assign({}, opt, { headers: Object.assign({ 'x-admin-key': key(), 'x-tk-key': tkKey() }, opt.headers || {}) }));
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error(j.error || ('HTTP ' + r.status));
    return j;
  }
  const P = 'tk_';
  const subs = {}, docSubs = {}, timers = {};
  const snap = docs => ({ size: docs.length, metadata: { fromCache: false }, docs: docs.map(d => ({ id: d.id, data: () => d.data })) });
  const dsnap = (id, data) => ({ id, exists: !!data, data: () => data, metadata: { fromCache: false } });
  async function pull(c) { const j = await api('c/' + P + c); (subs[c] || []).forEach(s => { try { s[0](snap(j.docs)) } catch (e) { console.error(e) } }) }
  async function pullDoc(path) { const [c, i] = path.split('/'); const j = await api('d/' + P + c + '/' + encodeURIComponent(i)); (docSubs[path] || []).forEach(s => { try { s[0](dsnap(i, j.data)) } catch (e) { console.error(e) } }) }
  const fail = (list, e) => (list || []).forEach(s => s[1] && s[1](e));
  // many writes in a row (bulk import) → refetch once
  function later(c, path) {
    clearTimeout(timers[c]);
    timers[c] = setTimeout(() => { if (subs[c]) pull(c).catch(e => fail(subs[c], e)); if (docSubs[path]) pullDoc(path).catch(e => fail(docSubs[path], e)) }, 250);
  }
  const rid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  const db = {
    collection(c) {
      return {
        onSnapshot(cb, er) { (subs[c] = subs[c] || []).push([cb, er]); pull(c).catch(e => er && er(e)); return () => { subs[c] = subs[c].filter(s => s[0] !== cb) } },
        async get() { return snap((await api('c/' + P + c)).docs) },
        async add(body) { const id = rid(); await db.doc(c + '/' + id).set(body); return { id } }
      };
    },
    doc(path) {
      const [c, i] = path.split('/'), u = 'd/' + P + c + '/' + encodeURIComponent(i);
      return {
        async set(body) { await api(u, { method: 'PUT', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) }); later(c, path) },
        async delete() { await api(u, { method: 'DELETE' }); later(c, path) },
        async get() { return dsnap(i, (await api(u)).data) },
        onSnapshot(cb, er) { (docSubs[path] = docSubs[path] || []).push([cb, er]); pullDoc(path).catch(e => er && er(e)); return () => { docSubs[path] = docSubs[path].filter(s => s[0] !== cb) } }
      };
    }
  };
  const assets = {
    async upload(blob) {
      const r = await fetch('/api/media', { method: 'POST', headers: { 'x-admin-key': key(), 'x-tk-key': tkKey(), 'content-type': blob.type || 'image/webp' }, body: blob });
      const j = await r.json().catch(() => ({}));
      if (!r.ok) throw new Error(j.error === 'too large' ? '图片太大了' : (j.error || 'HTTP ' + r.status));
      return { id: j.id, url: j.url };
    }
  };
  const downloads = {
    async save({ filename, data, mimeType }) {
      const b = data instanceof Blob ? data : new Blob([data], { type: mimeType || (/\.json$/.test(filename) ? 'application/json' : 'text/csv') + ';charset=utf-8' });
      const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = filename; document.body.appendChild(a); a.click();
      setTimeout(() => { URL.revokeObjectURL(a.href); a.remove() }, 1500);
    }
  };

  // ---- lock screen
  let authP = null;
  let isSet = true;
  const authed = () => authP || (authP = api('tkauth').then(j => { isSet = !!j.set; return !!j.ok }).catch(() => false));
  function lock() {
    if (document.getElementById('tkLock')) return;
    const d = document.createElement('div'); d.id = 'tkLock';
    d.innerHTML = `<style>#tkLock{position:fixed;inset:0;z-index:999;display:grid;place-items:center;padding:20px;background:#fdf3dcf2;font-family:"ZCOOL KuaiLe","PingFang SC",sans-serif;color:#6b4430}
#tkLock form{width:min(360px,100%);background:#fffbf3;border:3px solid #9a6a4a;border-radius:18px 22px 16px 20px;padding:22px;text-align:center;box-shadow:4px 5px 0 #9a6a4a55}
#tkLock h2{margin:.2em 0;color:#c9567f;font-size:24px}#tkLock p{margin:.3em 0 1em;font-size:15px}
#tkLock input{width:100%;font:16px system-ui;padding:10px 12px;border:2px solid #9a6a4a;border-radius:10px;margin-bottom:12px;background:#fff}
#tkLock button{min-height:44px;width:100%;border:2.5px solid #9a6a4a;border-radius:14px;background:#f6b8c8;color:#5a2a3a;font:inherit;font-size:17px;cursor:pointer}
#tkLock .e{color:#c9567f;font-size:14px;min-height:1.4em}#tkLock a{color:#c9567f;font-size:14px}</style>
<form><div style="font-size:44px">🍓🔒</div><h2>小鱿鱼的私人小店</h2><p class="t"></p>
<input type="password" class="p1" aria-label="店长密码" placeholder="店长密码"><input type="password" class="p2" autocomplete="new-password" aria-label="再输一次密码" placeholder="再输一次，确认一下" hidden><div class="e" role="alert"></div><button></button><p style="margin-top:14px"><a href="/">← 回 SQUID☆STAR</a></p></form>`;
    document.body.appendChild(d);
    const f = d.querySelector('form'), inp = d.querySelector('.p1'), inp2 = d.querySelector('.p2'), e = d.querySelector('.e');
    d.querySelector('.t').textContent = isSet ? '这里只给店长看哦～输入店长密码就能进' : '第一次开店！给小店设一个只有你知道的密码吧（至少 6 位）';
    d.querySelector('button').textContent = isSet ? '开门 ♥' : '设好密码，开店 ♥';
    inp.autocomplete = isSet ? 'current-password' : 'new-password'; inp2.hidden = isSet;
    f.onsubmit = async ev => {
      ev.preventDefault(); e.textContent = '';
      const pw = inp.value;
      if (!isSet) {
        if (pw.length < 6) { e.textContent = '密码至少要 6 位哦'; return }
        if (pw !== inp2.value) { e.textContent = '两次输的不一样，再看看～'; return }
        try { await api('tkauth', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ pw }) }) }
        catch (err) { e.textContent = '设密码没成功：' + err.message; return }
      }
      ls.set('tk_key', pw); authP = null;
      if (await authed()) location.reload(); else { ls.del('tk_key'); authP = null; e.textContent = '密码不对哦，再试一次～' }
    };
    setTimeout(() => inp.focus(), 50);
  }
  const ready = authed().then(ok => { if (!ok) { if (document.body) lock(); else addEventListener('DOMContentLoaded', lock) } return ok });
  const never = new Promise(() => {});
  window.claude = {
    use: async name => {
      if (!(await ready)) return never; // page waits behind the lock screen
      return name === 'db' ? db : name === 'assets' ? assets : name === 'downloads' ? downloads : null;
    }
  };
  window.TK = { authed, logout() { ls.del('tk_key'); location.reload() } };
})();
