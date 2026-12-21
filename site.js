/* 【全站只需要這一個共用檔案，請與 HTML 放在同一個資料夾】
 * 共用頂列（Logo / 標題 / 作者）、分類導覽列與頁尾
 * 用法：在頁面中放
 *   <script src="site.js" data-part="nav" data-current="artwork" data-add></script>
 *   <script src="site.js" data-part="footer" data-current="artwork"></script>
 * data-no-links：只顯示頂列、不顯示分類導覽列（首頁用）
 * data-current：目前頁面的 key（首頁留空）；data-add：顯示「新增項目」按鈕
 * data-no-home：頁尾不顯示「回到首頁」連結
 * 新增或改名分類頁時，修改下方 PAGES。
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
    // 左上角 logo 圖片（與 HTML 放同一個資料夾）；透明背景請用 .png（.jpg 不支援透明）
    // 留空 '' 則顯示預設圓環圖示
    var LOGO_IMG = 'logo2.jpg';
    // 頂列背景圖；留空 '' 則使用內建的深灰色調圖片，也可填入檔名，例如 'header.jpg'
    var HEADER_IMG = '';
    // ===========================

    // ---- 共用設定（只需執行一次）：Tailwind 字體與配色、捲軸樣式、頂列樣式 ----
    if (!window.__siteInit) {
        window.__siteInit = true;
        if (window.tailwind) {
            tailwind.config = {
                theme: { extend: {
                    fontFamily: { sans: ['Inter', 'sans-serif'], serif: ['Noto Serif TC', 'serif'] },
                    colors: { warm: { 50: '#FAF9F6', 100: '#F5F3EF', 200: '#E6E2DD', 800: '#333130', 900: '#1F1E1D' } }
                } }
            };
        }
        var st = document.createElement('style');
        st.textContent =
            '::-webkit-scrollbar{width:6px}' +
            '::-webkit-scrollbar-track{background:#FAF9F6}' +
            '::-webkit-scrollbar-thumb{background:#D1D5DB;border-radius:9999px}' +
            '::-webkit-scrollbar-thumb:hover{background:#9CA3AF}' +
            // 頂列使用自己的 CSS，不依賴 Tailwind，確保一定會顯示
            '.site-hd{background-color:#6b6a68;background-position:center;background-size:cover;background-repeat:no-repeat;color:#fff;display:block;width:100%}' +
            '.site-hd a{color:#fff;text-decoration:none}' +
            '.site-hd-in{max-width:56rem;margin:0 auto;padding:0 24px;height:56px;display:grid;grid-template-columns:1fr auto 1fr;align-items:center}' +
            '.site-hd-logo{justify-self:start;display:block;line-height:0;transition:opacity .2s}' +
            '.site-hd-logo:hover{opacity:.7}' +
            '.site-hd-logo svg{width:28px;height:28px;display:block}' +
            '.site-hd-logo img{height:32px;width:auto;max-width:140px;object-fit:contain;display:block}' +
            '.site-hd-title{font-family:"Noto Serif TC",serif;font-size:10px;letter-spacing:.2em;text-align:center;white-space:nowrap}' +
            '.site-hd-by{justify-self:end;font-family:"Noto Serif TC",serif;font-weight:300;font-size:12px;letter-spacing:.05em;color:#fff}' +
            '@media(min-width:768px){' +
              '.site-hd-in{height:72px}' +
              '.site-hd-logo svg{width:32px;height:32px}' +
              '.site-hd-logo img{height:40px}' +
              '.site-hd-title{font-size:15px;letter-spacing:.3em}' +
              '.site-hd-by{font-size:14px}' +
            '}';
        document.head.appendChild(st);
    }

    var s = document.currentScript;
    var part = s.getAttribute('data-part');
    var current = s.getAttribute('data-current') || '';
    var html = '';

    if (part === 'nav') {
        var links = PAGES.map(function (p) {
            var cls = p.key === current
                ? 'text-slate-900 border-b border-slate-900'
                : 'text-slate-500 hover:text-slate-900';
            return '<a href="' + p.href + '" class="' + cls + ' pb-0.5 whitespace-nowrap transition">' + p.label + '</a>';
        }).join('');

        var addBtn = s.hasAttribute('data-add')
            ? '<button id="openAddModalBtn" class="flex-shrink-0 inline-flex items-center space-x-2 text-xs font-medium uppercase tracking-widest text-slate-700 hover:text-slate-900 bg-white border border-warm-200 hover:border-slate-400 px-4 py-2 rounded-full shadow-sm transition-all duration-200 hover:shadow">' +
              '<i class="fa-solid fa-plus text-xs"></i><span>新增項目</span></button>'
            : '';

        var logoSvg =
            '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
              '<circle cx="12" cy="12" r="10" stroke="currentColor" stroke-width="1.2"/>' +
              '<circle cx="12" cy="12" r="3.5" fill="currentColor"/>' +
            '</svg>';

        var logo = LOGO_IMG
            ? '<img src="' + LOGO_IMG + '" alt="logo">'
            : logoSvg;

        html =
            // 頂列：左 Logo、正中標題、最右作者
            '<header id="site-header" class="site-hd">' +
              '<div class="site-hd-in">' +
                '<a id="site-logo" class="site-hd-logo" href="index.html" aria-label="回到首頁">' + logo + '</a>' +
                '<a class="site-hd-title" href="index.html">' + SITE_TITLE + '</a>' +
                '<span class="site-hd-by">' + SITE_BY + '</span>' +
              '</div>' +
            '</header>';

        // 分類導覽列（首頁用 data-no-links 隱藏）
        if (!s.hasAttribute('data-no-links')) {
            html +=
                '<nav class="sticky top-0 z-30 backdrop-blur-md bg-warm-50/80 border-b border-warm-200/60">' +
                  '<div class="max-w-4xl mx-auto px-6 h-14 flex items-center justify-between gap-4">' +
                    '<div class="flex items-center space-x-5 md:space-x-8 text-[11px] md:text-xs font-medium uppercase tracking-widest overflow-x-auto">' + links + '</div>' +
                    addBtn +
                  '</div>' +
                '</nav>';
        }
    } else if (part === 'footer') {
        var home = (current && !s.hasAttribute('data-no-home'))
            ? ' · <a href="index.html" class="hover:text-slate-700 transition">回到首頁</a>'
            : '';
        html =
            '<footer class="border-t border-warm-200/60 py-8 bg-warm-50">' +
              '<div class="max-w-4xl mx-auto px-6 text-xs text-slate-400">' +
                '<p>© 2026 ' + SITE_TITLE + ' ' + SITE_BY + home + '</p>' +
              '</div>' +
            '</footer>';
    }

    s.insertAdjacentHTML('beforebegin', html);

    if (part === 'nav') {
        // 頂列背景圖（用程式設定，避免超長的內嵌樣式）
        var hd = document.getElementById('site-header');
        if (hd) hd.style.backgroundImage = 'url("' + (HEADER_IMG || defaultHeaderImg()) + '")';

        // logo 照片載入失敗時，退回預設的圓環圖示
        var li = document.querySelector('#site-logo img');
        if (li) li.onerror = function () { this.outerHTML = logo; };
    }

    // 內建的深灰色調頂列背景圖
    function defaultHeaderImg() {
        return 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAkGBwgHBgkIBwgKCgkLDRYPDQwMDRsUFRAWIB0iIiAdHx8kKDQsJCYxJx8fLT0tMTU3Ojo6Iys/RD84QzQ5Ojf/2wBDAQoKCg0MDRoPDxo3JR8lNzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzc3Nzf/wAARCAB4BkADASIAAhEBAxEB/8QAHwAAAQUBAQEBAQEAAAAAAAAAAAECAwQFBgcICQoL/8QAtRAAAgEDAwIEAwUFBAQAAAF9AQIDAAQRBRIhMUEGE1FhByJxFDKBkaEII0KxwRVS0fAkM2JyggkKFhcYGRolJicoKSo0NTY3ODk6Q0RFRkdISUpTVFVWV1hZWmNkZWZnaGlqc3R1dnd4eXqDhIWGh4iJipKTlJWWl5iZmqKjpKWmp6ipqrKztLW2t7i5usLDxMXGx8jJytLT1NXW19jZ2uHi4+Tl5ufo6erx8vP09fb3+Pn6/8QAHwEAAwEBAQEBAQEBAQAAAAAAAAECAwQFBgcICQoL/8QAtREAAgECBAQDBAcFBAQAAQJ3AAECAxEEBSExBhJBUQdhcRMiMoEIFEKRobHBCSMzUvAVYnLRChYkNOEl8RcYGRomJygpKjU2Nzg5OkNERUZHSElKU1RVVldYWVpjZGVmZ2hpanN0dXZ3eHl6goOEhYaHiImKkpOUlZaXmJmaoqOkpaanqKmqsrO0tba3uLm6wsPExcbHyMnK0tPU1dbX2Nna4uPk5ebn6Onq8vP09fb3+Pn6/9oADAMBAAIRAxEAPwCjRRRSGFFFFABRRRQAUUUUAJRRRQAUUUUAFFFFABSGlpDQAUUUUAApaKKACiiigAooooAKKKKAFooooAKKKWgApKWigAooooAKKKWgBKWiigBKKWigAooooAKKKKACiijFACUUtFAgooooAKKKSgAooooGJRRRQAUlLRQAlFLRQAlBpaSgBKKWkoAKSlooEJRRRQMSilpDQAlFFFACUUtJQAUlLRQAlJSmkoAKSlpKACiiigBKQ0tBoENNJSmkoGJRRQaAENJSmigBKSlpKAENJSmkoEFJS0lABSUtJQAUUUUAJRRRQMKKKKBBRRRQAUUUUAFFFFAwooooAKKKKACiiigAooooEFFFFABRRRQAUUUUAFFFFAAKWkpRQMKKKKBBS0UooGFFFKKBBSiigUALS0lLQAUtFFABS0lLQAUtFFAwpaSloEJRS0UDCiiigAopaKAEopaKAEooooAKKXFFACUUtFACUGlpKAEopaKAEopaKAEopcUlAgpKWigYlJS0UAJRS0UAJRRRQAlJS0UAJSUtFACUUtJQAlFLSUAIaSnGkoASiiigBKKWkoAKKKKAEopaSgAooooAKKKKACiiigDWooooAKKKKACiiigAooooASiiigAooooAKKKKACkNLSGgAoFFLQAUUUUAFFFFAC0lLSUAFLRRQAUUUtABRRRQAUUtJQAUtFFABRRRQAUUUUABooooAMUUUUAFFFLQAlFLRQAlFFFAgooooGFJS0UCEopaSgAooooASiiigYUUUUAJRS0lAhKKWkoAKKKKAEopaSgYUlLSUCEooooGFJS0lABRRRQAlIadSUAJSUtJQAlFLSUAFBpKKBCGkpaSgYlBpaQ0AJRRRQAlIaWkNACGkNKaDQAlJS0GgQlBoooASiiigYlFLSUAFFFFABRRRQIKKKKACiiigAooxRigYUUUYoAKKMUUAFFFFAgooooGFFFFABRRRQAUUUUAFLRRQIKWiigApaKWgAoFFLQAUoopRQAUtJS0DCloooAKWiloASloooAKWiloEJRRRQMKKWigBKKWigBMUUtFACUUtFACUUtFACUUtFACUUtBoATFGKKKAEopaKAEopaKAEpKdSUCEopaKBjaKWigBKKWkoASkp1JQAlFLSUAJRS0lACUUtJQAhpKcaSgBKSlooASiiigBKKWkoAKSlpKACig0UAFFFFABRRRQBrUUUUAFFFFABRRRQAUUUUAJRRRQAUUUUAFFFFABSGlpDQAUtFFABRRRQAUtFFABRRRQAUUUtABRRS0AFFFFABRRRQAUUUtACUtFFABRRS0CEoxRRQAUUUUAFFFLQAlFFFACUUtJQMMUYoooEGKKKKBhSUtJQIKKKKACkpaSgAooooAKQ0tJQAUhpaQ0AFFFFAAaSlpKBhSUtJQIDSUtJQMKSlpKBBRRRQMSiikNAgpKWkoGFJS0hoASilNJQAlJTjSUAJSUppKACkpaSgBDRRRQA00UtJQAlFKaSgQlFLSUAFJS0UAJRRRQAlFLRQMSiiigAooooAKKKKBBRRRQAUUUUAFBooNABRRRQMKKKKACiiigQYoxRRQAUtFFABS0lLQAUopKUUALRRS0AFLSUtABS0CloAKWgUtAwoopaAClpKWgQUUtFAwFFFLQISilooGJiiloxQIKKMUUAFFLRQMbS0UYoEFFGKKACiiigApKWigBKKWigYlFLRQAlGKMUYoATFFLRQIbRS4ooGJRS0UCEpKWigYlJTqSgBKSlooASkpaKAEpKWigBppKcaSgBKSlooASkpaKAEpKWigBKSlNJQAUUUGgAooooAKKKKANaiiigAooooAKKKKACiiigBKKKKACiiigAooooAKKKKACiiigAoooFAC0UUUAFFLRQIKKKKBhS0UUAFFFLQAUUUUCCiiloASloooAKKKKACiiigAooooAKKKKAEopcUUAJRRRQAUlFFABRRRQAUlLSUAFFFFACUUUUDCiikoEBooooAKSiigYUUUUCEooooAKSlpKAA0lFFABSUtJQAGiiigYhooNJQIKSlpKAEzRRRQMDSUtJQAGm0402gApKWigQlJSmigYlJS0hoAQ0lKaKAEpKWigQlFFFACUUtJQAlFLSUDCiiigQUUUUAJRS0UAJRRRQAUUUUAFFFFABQaKKACiiigAooooAKKKKACloFFABRRRQAooopaAClooFABS0UtAwFLRS0CClopaACloooGFLRS0CEFLRS0AJS0UtACUtFLQAlFFFABRS0UDExRS0UAJRS0UCEopaKAEopaKAEopaKBiUUtJQIKKKKAEopcUYoATFGKWigBKSnUlACUUtFAxKKWkoEJRS0UAJSU6koGNopaKAG0UtJQAlJTqSgBDTacaSgBKSlooASkpaSgBKKWkoAQ0lKaSgAooooAKKKKACiiigDWooooAKKKKACiiigAooooASiiigAooooAKKKKACiiigAooooAKWkpaACgUUUALRRRQAUtIKWgAFFFLQAUUUtABRRRQIKKKWgBKWiigAooooAKKKKACg0UlABRRRQAUUUGgBKKKKACkpaSgAooooAKQ0UUAFJRRQAUUlFABRRRQAUGkooAKKKSgAooooAKKKSgAooooASiiigBKKKKACkpaSgApKWkoGFJS0lAhKKKKBgaSlNJQIDSGlpDQAlBoooASiiigYlFLSUAIaSlNJQAUlLRQAlJS0UCEopaSgBKKKKACkpaKAEopaSgYUUUUCEooooGFFFFAgooooAKKKKACiiigAooooGFFLRQAUUUtAhKWilFABRRSigApRRS0AFLSUtAC0opBS0ALS0lLQAtFFLQAUUtAoAKWiigAopaKACiloxQAlFLRQAlFLiigBKKWigBKWiigBKKWigBKKWigBKKXFGKAEopcUUAJRRRQAUUUUAFFFFABSUtFACUUtJQAUlLRQAlFLRQA2ilpKAEopaSgBKSnUlAxKSlooAaaSnGm0AJSUtFADTRS0lACUlLQaAEpKWkNACUUUUABooooAKKKKANaiiigAooooAKKKKACiiigBKKKKACiiigAooooAKKKKACiiigApaQUtABS0lLQAUUUUAFKKKBQAUtJS0AFLQKKBBRRRQMWiiigQUUUtAwooooEBpKWigBKMUUUAFFFFACUUUUAFJRRQAlFFFABSUtJQAUlLSUAFFJRQAUUUlAC0lFFABRRSUAFFFFABSUUUAFFFFABSUUUAFJRRQAUUUlABRRSUABoopKACiikNABRRSUAFFFFACUUUUAIaSnUlAxKKKKBBRRRQAhpKU0lAxKKWkoAKSlooASiiigBKKKKBCUUtJQMKKKKBCUUtFACUUUUAJRS0UDEopaKAEopaKAEoopaAEpaKKBBRRRQAoooooGFKKSnUAFLSUtAgFKKBS0AFLRS0AFKKKUUAFLRSigApaKWgBKWiloAKKKKACloooAKKWigBKKWjFACUUtFACUUtFABRRRQAlFFFAwopaKAEopaKAEopaSgQYoxRRQAUUUUAFFFFACUUtFACUYoooAKKKKACkpcUUAJSUtFACUlLRQA2ilpKAEpKdSGgY00lONNoASkpaSgBKQ0tFACGkpaSgBDSUppKAEopaSgAooooAKKKKANaiiigAooooAKKKKACiiigBKKKKACiiigAooooAKKKKACiiigAFLSCloAKWkFLQAUUUtAgooooGLRQKKAFooooELRRRQAUUUtAwooooEFFFFAwooooEJRRRQAUGikoAKKKDQAlFFFACUGiigApKDRQAUlFFACUlFFAwoopKBBRRRQAUGkooAKKKKACikooAKKKKACkpaSgAooooASig0UAFJRRQAUlLSUAFJRRQAUlLSUAFFFFAAaSig0AJRRRQMSilpKACiiigQhopTSUDEopaSgApKWigBKSlooASkpaKBCUUUUAJRS0lAwooooEJRRRQAUUUUAFFFFABQaKKACiiigAooooAKWiigBaKKKAClpKWgApaBS0DClFFKKAClFJS0AKKWgUooEFKKBS0AApaKKAFooooAKWiigBaKKKACiiigYUUUUCCiiigAooooGFFFFABRRRQIKKKKACiiigAoNFFACUUtFAxKKWjFACUUuKKAEooooEFFFFABSUtFACUUtJQAUlLRQAlJS0UANopaSgYlJSmkNACGkpTSGgBKSlNIaAEpKWkoASkpaQ0AJSUppKACkpTSUAFFFBoAKKKKANaiiigAooooAKKKKACiiigBKKKKACiiigAooooAKKKKACiiigAFLRRQACloooABS0UUCCiiigYoooooAWiiigQtFFFABS0UUAFFFFABRRRQMKDRRQAlFFFABSUUUAFJRRQAUlFFAgNJRRQAUhoooAKSiigBKKKKBiUUUUCCkoooGFFFFAgpKKKACiiigAooooASiiigApKKKACiiigBKKKKAEooooASiiigYUlFFAgpKKKACiiigBKKKKACkoooGFFFFAgNJRRQAUUUUDEooooASiiigBKKKKACkoooAKKKKBCUUUUDEooooAKKKKBBRRRQAUUUUAFFFFABS0UUDCiiigQtFFFAwFLRRQIUUtFFAxRS0UUCFpRRRQAtKKKKBiiloooELSiiigApaKKBhS0UUCCiiigYtFFFAhKKKKBhS4oooEFFFFABRRRQAlFFFAwooooAKKKKACiiigAooooEFFFFABRRRQAUUUUAJRRRQMKKKKBBRRRQAlFFFAwpKKKBCGkNFFABSUUUDENNNFFAhKQ0UUDENIaKKAENBoooAaaSiigANJRRQAUUUUAFFFFAH//Z';
    }
})();
