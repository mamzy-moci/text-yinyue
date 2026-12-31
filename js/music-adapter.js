// chat-main/js/music-adapter.js
// Mochi music-player.js 桥接层 —— 把 Mochi 独有函数映射到 chat-main 现有能力
// 原则：只桥接，不改 music-player.js；所有点做防崩兜底
(function () {
  'use strict';

  var PREFIX = 'CHAT_APP_V3_';

  // ========== 工具：当前会话 ID ==========
  function _sid() {
    try {
      return (typeof SESSION_ID !== 'undefined' && SESSION_ID) ||
             (window.SESSION_ID) ||
             (localStorage.getItem('current_session_id')) ||
             'default';
    } catch (e) { return 'default'; }
  }

  // ========== storeFor / activeStore（localforage 包装） ==========
  function _lfKey(prefix) {
    return PREFIX + _sid() + '_' + prefix;
  }

    window.storeFor = function (prefix) {
    var base = 'CHAT_APP_V3_' + _sid() + '_' + prefix + '_';
    return {
      get: function (k) { try { return localStorage.getItem(base + k); } catch (e) { return null; } },
      set: function (k, v) { try { localStorage.setItem(base + k, String(v)); return true; } catch (e) { return false; } },
      remove: function (k) { try { localStorage.removeItem(base + k); } catch (e) {} },
      keys: function () {
        var out = [], i, k;
        for (i = 0; i < localStorage.length; i++) {
          k = localStorage.key(i);
          if (k && k.indexOf(base) === 0) out.push(k.slice(base.length));
        }
        return out;
      }
    };
  };

  window.activeStore = function () {
    return window.storeFor('music');
  };

  // ========== idb*（localforage 实现，能存 Blob） ==========
  window.idbSet = function (key, val) {
    return localforage.setItem(PREFIX + 'IDB_' + key, val);
  };
  window.idbGet = function (key) {
    return localforage.getItem(PREFIX + 'IDB_' + key);
  };
  window.idbDelete = function (key) {
    return localforage.removeItem(PREFIX + 'IDB_' + key);
  };
  window.idbGetAllKeys = function () {
    return localforage.keys().then(function (all) {
      var pre = PREFIX + 'IDB_';
      return all.filter(function (k) { return k.indexOf(pre) === 0; })
                .map(function (k) { return k.slice(pre.length); });
    });
  };
  window.idbGetMany = function (keys) {
    return Promise.all((keys || []).map(function (k) {
      return window.idbGet(k);
    }));
  };

  // ========== 弹窗：openModal / openTCPanel ==========
  window.openModal = function (a, b, c, d) {
    if (a && a.nodeType === 1) {
      if (typeof window.showModal === 'function') return window.showModal(a, b || null);
      if (a.style) a.style.display = 'flex';
      return;
    }
    var title = String(a || '');
    var cb = typeof c === 'function' ? c : null;
    var opts = d || {};
    var html = '';
    if (!opts.noInput) {
      html += '<input class="tc-input" id="__mochi_om_input" placeholder="' + (opts.placeholder || '') + '" style="width:100%;box-sizing:border-box;margin-bottom:10px;">';
    } else {
      html += '<div class="sm-set-hint">' + title + '</div>';
    }
    html += '<div class="mail-actions"><button class="cc-tool" id="__mochi_om_cancel">取消</button><button class="cc-tool" id="__mochi_om_ok">确定</button></div>';
    var panel = window.openTCPanel(title, html);
    var okBtn = document.getElementById('__mochi_om_ok');
    var cancelBtn = document.getElementById('__mochi_om_cancel');
    if (cancelBtn) cancelBtn.onclick = function () { document.getElementById('tc-mask').hidden = true; };
    if (okBtn) okBtn.onclick = function () {
      var inp = document.getElementById('__mochi_om_input');
      var val = inp ? inp.value : '';
      document.getElementById('tc-mask').hidden = true;
      if (cb) { try { cb(val); } catch (e) {} }
    };
    return panel;
  };

  // openTCPanel(title, html) —— 自建动态 modal，复用 chat-main 的 modal 样式
  window.openTCPanel = function (title, html, opts) {
    opts = opts || {};
try { if (typeof window.__exitBatch === 'function') window.__exitBatch(); } catch (e) {}
var _mask = document.getElementById('tc-mask');
if (!_mask) { _mask = document.createElement('div'); _mask.id = 'tc-mask'; _mask.style.cssText = 'display:none;'; document.body.appendChild(_mask); }
    if (!_mask._wired) {
      _mask._wired = true;
      try {
        var mo = new MutationObserver(function () {
          if (_mask.hasAttribute('hidden')) {
            document.querySelectorAll('.tc-panel-modal').forEach(function (w) {
              try { if (typeof window.hideModal === 'function') window.hideModal(w); } catch (e) {}
              setTimeout(function () { try { w.remove(); } catch (e) {} }, 320);
            });
            try {
              if (window.__floatForceShowBeforePanel) {
                window.__floatForceShowBeforePanel = false;
                var fl = document.getElementById('sm-float');
                var _mmA = document.getElementById('music-modal');
var _mmAOpen = _mmA && !_mmA.hidden && getComputedStyle(_mmA).display !== 'none';
if (!_mmAOpen) { if (fl) fl.hidden = false; if (typeof window.__renderFloat === 'function') setTimeout(function () { try { window.__renderFloat(); } catch (e) {} }, 60); }
              }
            } catch (e) {}
          }
        });
        mo.observe(_mask, { attributes: true, attributeFilter: ['hidden'] });
      } catch (e) {}
    }

    var id = opts.id || ('tc-panel-' + Date.now());
    var old = document.getElementById(id);
    if (old) { try { if (typeof window.hideModal === 'function') window.hideModal(old); } catch (e) {} old.remove(); }
        try {
      var fl = document.getElementById('sm-float');
      window.__floatForceShowBeforePanel = true;
      if (fl) fl.hidden = true;
    } catch (e) {}
    var wrap = document.createElement('div');
    wrap.id = id;
    wrap.className = 'modal tc-panel-modal';
    wrap.style.cssText = 'display:none;position:fixed;inset:0;z-index:9999;align-items:center;justify-content:center;background:rgba(0,0,0,0.45);';
    wrap.innerHTML =
      '<div class="modal-content" style="background:var(--secondary-bg,#fff);border-radius:20px;' +
      'width:90%;max-width:420px;max-height:88vh;overflow:auto;box-shadow:0 20px 60px rgba(0,0,0,0.4);' +
      'padding:18px;position:relative;">' +
        '<div class="modal-title" style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">' +
          '<span style="font-weight:600;font-size:16px;">' + (title || '') + '</span>' +
          '<button class="tc-panel-close" style="background:none;border:none;font-size:20px;cursor:pointer;color:inherit;">&times;</button>' +
        '</div>' +
        '<div class="tc-panel-body">' + (html || '') + '</div>' +
      '</div>';
    document.body.appendChild(wrap);

    var closeBtn = wrap.querySelector('.tc-panel-close');
    if (closeBtn) closeBtn.onclick = function () {
      if (typeof window.hideModal === 'function') window.hideModal(wrap);
      setTimeout(function () { try { wrap.remove(); } catch (e) {} }, 320);
    };
    // 点背景关闭
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) {
        if (typeof window.hideModal === 'function') window.hideModal(wrap);
        setTimeout(function () { try { wrap.remove(); } catch (e) {} }, 320);
      }
    });

    if (typeof window.showModal === 'function') {
      window.showModal(wrap, null);
    } else {
      wrap.style.display = 'flex';
    }
    if (typeof opts.onReady === 'function') { try { opts.onReady(wrap); } catch (e) {} }
    try {
      var _origRemove = wrap.remove.bind(wrap);
      wrap.remove = function () {
        try {
          if (window.__floatForceShowBeforePanel) {
            window.__floatForceShowBeforePanel = false;
            var fl = document.getElementById('sm-float');
            var _mmB = document.getElementById('music-modal');
var _mmBOpen = _mmB && !_mmB.hidden && getComputedStyle(_mmB).display !== 'none';
if (!_mmBOpen) { if (fl) fl.hidden = false; if (typeof window.__renderFloat === 'function') setTimeout(function () { try { window.__renderFloat(); } catch (e) {} }, 60); }
          }
        } catch (e) {}
        return _origRemove();
      };
    } catch (e) {}
    return wrap;
  };

  // ========== 消息：chatAddSystem / chatAddIn ==========
  window.chatAddSystem = function (text, extra) {
    try {
      var msg = Object.assign({ sender: 'system', text: String(text || ''), type: 'system', timestamp: new Date().toISOString() }, extra || {});
      if (!msg.timestamp) msg.timestamp = new Date().toISOString();
      if (typeof window.addMessage === 'function') window.addMessage(msg);
      else if (typeof addMessage === 'function') addMessage(msg);
    } catch (e) { console.warn('[music-adapter] chatAddSystem fail', e); }
  };

  window.chatAddIn = function (text, extra) {
    try {
      var msg = Object.assign({ sender: 'ta', text: String(text || ''), type: 'text', timestamp: new Date().toISOString() }, extra || {});
      if (!msg.timestamp) msg.timestamp = new Date().toISOString();
      if (typeof window.addMessage === 'function') window.addMessage(msg);
      else if (typeof addMessage === 'function') addMessage(msg);
    } catch (e) { console.warn('[music-adapter] chatAddIn fail', e); }
  };

  // ========== taMusicSys / taMusicSay ==========
  window.taMusicSys = function (text) { window.chatAddSystem(text); };
  window.taMusicSay = function (text) { window.chatAddIn(text); };

  // ========== 字卡池 ==========
  window.getLibPool = function () {
    try {
      if (typeof customReplies !== 'undefined' && Array.isArray(customReplies)) return customReplies.slice();
      if (window._customReplies && Array.isArray(window._customReplies)) return window._customReplies.slice();
    } catch (e) {}
    return [];
  };

  window.getInteractPool = function () { return window.getLibPool(); };

  window.pickAskCardReply = function () {
    var pool = window.getLibPool();
    if (!pool.length) return '';
    return pool[Math.floor(Math.random() * pool.length)];
  };

  // ========== 概率 / 兜底类：安全恒等 ==========
  window.dcfGet = function () { return 100; };       // 默认卡不关闭
  window.icProb = function (p) { return p; };        // 概率恒等
  window.taFit = function (t) { return t; };         // 文本适配恒等
  window.isDefaultCardOff = function () { return false; };
  window.gateCardFallback = function (text) { return text; };

  // ========== 联系人 / 通话 ==========
  window.getContacts = function () {
    // chat-main 无通讯录；返回空数组，music-player 里按「无联系人」分支走
    return [];
  };
  window.musicHoldForCall = function () { return false; }; // 通话暂停音乐：先兜底 false

  // ========== 文件选择 ==========
  window.mochiFilePick = function (opts) {
    opts = opts || {};
    if (opts.noClick) return Promise.resolve(null);
    return new Promise(function (resolve) {
      var input = document.createElement('input');
      input.type = 'file';
      input.accept = opts.accept || 'audio/*,image/*';
      if (opts.multiple) input.multiple = true;
      input.style.display = 'none';
      document.body.appendChild(input);
      input.onchange = function () {
        var files = input.files ? Array.prototype.slice.call(input.files) : [];
        input.remove();
        if (typeof opts.onFiles === 'function') { try { opts.onFiles(files); } catch (e) {} }
        resolve(opts.multiple ? files : (files[0] || null));
      };
      input.click();
    });
  };
  window.mochiFilePickDoor = function (btn, opts) {
    if (!btn || !opts) return;
    btn.addEventListener('click', function () { window.mochiFilePick(opts); });
  };
  window.mochiFilePickGuard = function (input, cb) {
    if (input && typeof cb === 'function') input.addEventListener('change', function () { cb(); });
  };
  window.mochiFilePickLabel = function (text) { return text; };  window.mochiFilePickLabel = function (text) { return text; };

  // ========== 图片压缩 ==========
  window.mochiImgIngest = function (file, maxSize) {
    if (typeof window.cropImageToSquare === 'function') {
      return window.cropImageToSquare(file, maxSize || 640);
    }
    return Promise.resolve('');
  };

  // ========== 悬浮窗位置存取 ==========
  window.musicFloatGet = function () {
    try { return JSON.parse(localStorage.getItem('musicFloatPos') || 'null'); } catch (e) { return null; }
  };
  window.musicFloatSet = function (pos) {
    try { localStorage.setItem('musicFloatPos', JSON.stringify(pos || null)); } catch (e) {}
  };

  // ========== 设备 ==========
  window.mochiDevice = {
    isMobile: /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent || ''),
    isIOS: /iPhone|iPad|iPod/i.test(navigator.userAgent || ''),
  };

  // ========== 运行时标记 ==========
  window.__mochiDataReady = window.__mochiDataReady || true;
window.__mochiLoaded = Array.isArray(window.__mochiLoaded) ? window.__mochiLoaded : [];
window.__mochiErrLoaded = Array.isArray(window.__mochiErrLoaded) ? window.__mochiErrLoaded : [];

  // ========== 挂点：chat-main 的 addMessage / showModal / hideModal / cropImageToSquare ==========
  try {
    if (typeof window.showModal === 'function') window.showModal = window.showModal;
    if (typeof window.hideModal === 'function') window.hideModal = window.hideModal;
  } catch (e) {}

  console.log('[music-adapter] ready');
})();