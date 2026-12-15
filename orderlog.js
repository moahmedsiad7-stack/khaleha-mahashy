/* Order capture for khaleha-mahashy.
 * One job: make sure an order the customer placed is recorded, and know for certain
 * whether it was. The order is saved in the browser first, sent to the Apps Script
 * endpoint, and removed only after the endpoint acknowledges it. */
(function (root) {
  'use strict';

  var ENDPOINT = 'https://script.google.com/macros/s/AKfycbwPKNjRQuMCcpo16ZLgeIeKaY-plplJW7WdCMY2_FiO8gSdztyri6k7yPzEGn5x-FHZ/exec';
  var TOKEN = 'M7OijGLEMpFJjiWpeHoEap6';
  var KEY = 'km_pending_orders_v1';
  var RETRY_MS = 20000;
  var SEND_TIMEOUT_MS = 15000;

  var lastAttempt = 0;
  var sending = false;

  function store() {
    try { return root.localStorage || null; } catch (e) { return null; }
  }

  function readQueue() {
    var s = store();
    if (!s) return [];
    try {
      var raw = s.getItem(KEY);
      var list = raw ? JSON.parse(raw) : [];
      return Object.prototype.toString.call(list) === '[object Array]' ? list : [];
    } catch (e) { return []; }
  }

  function writeQueue(list) {
    var s = store();
    if (!s) return false;
    try { s.setItem(KEY, JSON.stringify(list)); return true; } catch (e) { return false; }
  }

  function newId() {
    return 'o' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
  }

  function enqueue(payload) {
    var rec = { cid: newId(), at: Date.now(), data: payload };
    var list = readQueue();
    list.push(rec);
    writeQueue(list);
    return rec;
  }

  function dequeue(cid) {
    var list = readQueue().filter(function (r) { return r && r.cid !== cid; });
    writeQueue(list);
  }

  function toast(msg, ms) {
    var el = root.document && root.document.getElementById('toast');
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    if (el._kmTimer) root.clearTimeout(el._kmTimer);
    el._kmTimer = root.setTimeout(function () { el.hidden = true; }, ms || 4000);
  }

  function bodyFor(rec) {
    var p = new URLSearchParams();
    p.set('token', TOKEN);
    p.set('cid', rec.cid);
    p.set('data', JSON.stringify(rec.data));
    return p;
  }

  function withTimeout(promise, ms) {
    return new Promise(function (resolve, reject) {
      var t = root.setTimeout(function () { reject(new Error('timeout')); }, ms);
      promise.then(function (v) { root.clearTimeout(t); resolve(v); },
                   function (e) { root.clearTimeout(t); reject(e); });
    });
  }

  function postJson(rec) {
    var body = bodyFor(rec);
    return withTimeout(root.fetch(ENDPOINT, {
      method: 'POST',
      redirect: 'follow',
      body: body
    }), SEND_TIMEOUT_MS).then(function (res) {
      if (!res || !res.ok) throw new Error('http ' + (res ? res.status : 'none'));
      return res.json();
    }).then(function (j) {
      if (!j || j.ok !== true) throw new Error('nack ' + (j && j.error ? j.error : ''));
      return j;
    });
  }

  function getJsonp(rec) {
    return new Promise(function (resolve, reject) {
      var doc = root.document;
      if (!doc) { reject(new Error('no document')); return; }
      var cb = 'kmcb_' + Math.random().toString(36).slice(2);
      var s = doc.createElement('script');
      var done = false;
      var timer = root.setTimeout(function () { finish(new Error('timeout')); }, SEND_TIMEOUT_MS);
      function finish(err, val) {
        if (done) return;
        done = true;
        root.clearTimeout(timer);
        try { delete root[cb]; } catch (e) { root[cb] = undefined; }
        if (s.parentNode) s.parentNode.removeChild(s);
        if (err) reject(err); else resolve(val);
      }
      root[cb] = function (j) {
        if (!j || j.ok !== true) { finish(new Error('nack')); return; }
        finish(null, j);
      };
      s.onerror = function () { finish(new Error('script error')); };
      s.src = ENDPOINT + '?token=' + encodeURIComponent(TOKEN) +
              '&cid=' + encodeURIComponent(rec.cid) +
              '&data=' + encodeURIComponent(JSON.stringify(rec.data)) +
              '&callback=' + cb;
      doc.head.appendChild(s);
    });
  }

  function send(rec) {
    return postJson(rec).catch(function () { return getJsonp(rec); });
  }

  function flush(opts) {
    opts = opts || {};
    var now = Date.now();
    if (sending) return Promise.resolve({ skipped: 'busy' });
    if (!opts.force && now - lastAttempt < RETRY_MS) return Promise.resolve({ skipped: 'recent' });
    var list = readQueue();
    if (!list.length) return Promise.resolve({ done: 0 });

    sending = true;
    lastAttempt = now;
    var sent = 0;

    return list.reduce(function (chain, rec) {
      return chain.then(function (stop) {
        if (stop) return stop;
        return send(rec).then(function () {
          dequeue(rec.cid);
          sent++;
          if (root.document && sent === 1 && opts.announce) {
            toast('تم تسجيل الطلب', 6000);
          }
          return null;
        }).catch(function () {
          return 'failed';
        });
      });
    }, Promise.resolve(null)).then(function (stop) {
      sending = false;
      var left = readQueue().length;
      return { sent: sent, pending: left, stopped: stop === 'failed' };
    });
  }

  function submit(payload) {
    var rec = enqueue(payload);
    flush({ force: true, announce: true }).then(function (r) {
      if (r && r.pending > 0) {
        toast('الطلب لم يتسجل عندنا، بنعيد المحاولة تلقائيًا', 6000);
      }
    });
    return rec.cid;
  }

  function pending() { return readQueue().length; }

  function init() {
    if (root.document) {
      var kick = function () { flush({ announce: false }); };
      if (root.document.readyState === 'loading') {
        root.document.addEventListener('DOMContentLoaded', kick);
      } else {
        root.setTimeout(kick, 0);
      }
      root.addEventListener('online', function () { flush({ force: true, announce: false }); });
      root.document.addEventListener('visibilitychange', function () {
        if (!root.document.hidden) flush({ announce: false });
      });
    }
  }

  var api = {
    submit: submit,
    flush: flush,
    pending: pending,
    readQueue: readQueue,
    init: init,
    _endpoint: ENDPOINT
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.OrderLog = api;
  if (!root.document || root.document.readyState !== 'undefined') init();
})(typeof window !== 'undefined' ? window : globalThis);
