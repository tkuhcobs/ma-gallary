/* 單張放大：openViewer([{ src, alt }], 第幾張)
 * 左右鍵、滑動或按鈕切換；Esc、關閉鈕或瀏覽器的上一頁關閉。 */
var ICONS = {
    prev: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H4m6-6-6 6 6 6"/></svg>',
    next: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h16m-6-6 6 6-6 6"/></svg>',
    close: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 5 14 14M19 5 5 19"/></svg>'
};

var openViewer = (function () {
    var box = document.createElement('dialog');
    box.className = 'viewer';
    box.setAttribute('aria-label', '放大檢視照片');
    box.innerHTML =
        '<img class="photo" alt="">' +
        '<button type="button" class="icon prev" aria-label="上一張">' + ICONS.prev + '</button>' +
        '<button type="button" class="icon next" aria-label="下一張">' + ICONS.next + '</button>' +
        '<p class="count" aria-live="polite"></p>' +
        '<button type="button" class="icon close" aria-label="關閉">' + ICONS.close + '</button>';
    document.body.appendChild(box);

    var img = box.querySelector('img');
    var prev = box.querySelector('.prev');
    var next = box.querySelector('.next');
    var list = [], cur = 0, touch = null;

    function inViewer() { return !!(history.state && history.state.viewer); }

    function at(i) { return list[(i + list.length) % list.length]; }

    function show(i) {
        cur = (i + list.length) % list.length;
        img.classList.remove('in');
        img.alt = list[cur].alt;
        img.src = list[cur].src;
        box.querySelector('.count').textContent = (cur + 1) + ' / ' + list.length;
        new Image().src = at(cur + 1).src;   // 先載入前後兩張
        new Image().src = at(cur - 1).src;
    }

    img.onload = function () { img.classList.add('in'); };
    prev.addEventListener('click', function () { show(cur - 1); });
    next.addEventListener('click', function () { show(cur + 1); });
    box.querySelector('.close').addEventListener('click', function () { box.close(); });
    box.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowLeft') show(cur - 1);
        if (e.key === 'ArrowRight') show(cur + 1);
    });
    box.addEventListener('touchstart', function (e) {
        touch = e.touches.length === 1 ? e.touches[0] : null;
    }, { passive: true });
    box.addEventListener('touchend', function (e) {
        var zoomed = window.visualViewport && visualViewport.scale > 1.01;   // 雙指放大時不切換
        if (!touch || zoomed || list.length < 2) return;
        var dx = e.changedTouches[0].clientX - touch.clientX;
        var dy = e.changedTouches[0].clientY - touch.clientY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.5) show(cur + (dx < 0 ? 1 : -1));
        touch = null;
    });

    // 開啟時多一筆瀏覽紀錄，讓手機的「上一頁」只關閉照片
    box.addEventListener('close', function () { if (inViewer()) history.back(); });
    window.addEventListener('popstate', function () {
        if (!inViewer()) { if (box.open) box.close(); }
        else if (!box.open) history.back();
    });
    if (inViewer()) history.back();   // 在放大畫面重新整理

    return function (photos, i) {
        list = photos;
        prev.hidden = next.hidden = list.length < 2;
        history.pushState({ viewer: true }, '');
        show(i);
        box.showModal();
    };
})();
