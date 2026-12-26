/* 鹊洛 Quallo · 官网脚本（IE9 标准，无动效） */
(function () {
  'use strict';

  function addEvent(el, type, fn) {
    if (!el) return;
    if (el.addEventListener) el.addEventListener(type, fn, false);
    else if (el.attachEvent) el.attachEvent('on' + type, fn);
  }
  function hasClass(el, name) {
    return !!el && (' ' + el.className + ' ').indexOf(' ' + name + ' ') > -1;
  }
  function addClass(el, name) {
    if (el && !hasClass(el, name)) el.className = (el.className ? el.className + ' ' : '') + name;
  }
  function removeClass(el, name) {
    if (!el || !hasClass(el, name)) return;
    el.className = (' ' + el.className + ' ').replace(' ' + name + ' ', ' ').replace(/^\s+|\s+$/g, '');
  }
  function scrollTop() {
    return window.pageYOffset || document.documentElement.scrollTop || document.body.scrollTop || 0;
  }
  function findAncestor(el, names) {
    while (el && el.nodeType === 1) {
      for (var i = 0; i < names.length; i++) if (hasClass(el, names[i])) return el;
      el = el.parentNode;
    }
    return null;
  }

  /* ---------- 头部滚动阴影 ---------- */
  var header = document.querySelector('.site-header');
  function onScrollHeader() {
    if (!header) return;
    if (scrollTop() > 16) addClass(header, 'is-scrolled');
    else removeClass(header, 'is-scrolled');
  }
  addEvent(window, 'scroll', onScrollHeader);
  onScrollHeader();

  /* ---------- 轻量防图：禁止拖拽与右键另存 ---------- */
  var imgs = document.getElementsByTagName('img');
  for (var i = 0; i < imgs.length; i++) imgs[i].setAttribute('draggable', 'false');
  addEvent(document, 'dragstart', function (e) {
    e = e || window.event;
    var t = e.target || e.srcElement;
    if (t && t.tagName === 'IMG') {
      if (e.preventDefault) e.preventDefault(); else e.returnValue = false;
    }
  });
  addEvent(document, 'contextmenu', function (e) {
    e = e || window.event;
    var t = e.target || e.srcElement;
    var block = t && t.closest ? t.closest('.art-card,.sticker-poster,.sticker-qr,.art-certs,.portrait-zoom,.birthday')
      : findAncestor(t, ['art-card', 'sticker-poster', 'sticker-qr', 'art-certs', 'portrait-zoom', 'birthday']);
    if (block) {
      if (e.preventDefault) e.preventDefault(); else e.returnValue = false;
    }
  });
})();
