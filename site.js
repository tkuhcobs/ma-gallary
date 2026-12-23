/* 共用頂列與頁尾
 * 用法：在頁面中放
 *   <script src="site.js" data-part="nav" data-current="artwork"></script>
 *   <script src="site.js" data-part="footer"></script>
 * data-no-links：不顯示分類連結（首頁用，首頁本身就是分類選單）
 * data-current：目前頁面的 key
 * 新增或改名分類頁時，修改下方 PAGES，首頁的選單在 index.html。
 */
(function () {
    // ===== 可自行修改的設定 =====
    var PAGES = [
        { key: 'artwork',         label: 'Artwork',         href: 'artwork.html' },
        { key: 'photography',     label: 'Photography',     href: 'photography.html' },
        { key: 'visual-diary',    label: 'Visual Diary',    href: 'visual-diary.html' },
        { key: 'editing-studies', label: 'Editing Studies', href: 'editing-studies.html' }
    ];
    var SITE_TITLE = 'SOFTLY, STILL';
    var SITE_BY = 'by mxt.';
    var LOGO_IMG = 'logo.png';   // 透明背景的簽名
    // ===========================

    var s = document.currentScript;
    var current = s.getAttribute('data-current');
    var html;

    if (s.getAttribute('data-part') === 'nav') {
        var tag = s.hasAttribute('data-no-links') ? 'h1' : 'div';   // 首頁的網站名稱就是主標題
        html =
            '<a class="skip" href="#main">跳到主要內容</a>' +
            '<header class="hd">' +
              '<a class="hd-brand" href="index.html">' +
                '<img src="' + LOGO_IMG + '" alt="" width="320" height="256">' +
                '<' + tag + ' class="hd-name">' + SITE_TITLE + ' <span>' + SITE_BY + '</span></' + tag + '>' +
              '</a>' +
              (s.hasAttribute('data-no-links') ? '' :
                '<nav class="hd-nav" aria-label="作品分類">' + PAGES.map(function (p) {
                    return '<a href="' + p.href + '"' + (p.key === current ? ' aria-current="page"' : '') + '><span>' + p.label + '</span></a>';
                }).join('') + '</nav>') +
            '</header>';
    } else {
        html = '<footer class="ft">© 2026 ' + SITE_TITLE + ' ' + SITE_BY + '</footer>';
    }
    s.insertAdjacentHTML('beforebegin', html);
})();
