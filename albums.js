/* Photography：封面牆與全螢幕相簿（內容在 data/photography.json）
 * 開啟相簿時網址會變成 photography.html#album-1，可以直接分享。 */
(function () {
    var root = document.getElementById('albums');
    var sheet = document.getElementById('sheet');
    var wall = document.getElementById('wall');
    var wide = window.matchMedia('(min-width: 768px)');
    var albums = [], list = [], shown = 0;

    function text(parent, tag, value) {
        if (!value) return;
        var n = document.createElement(tag);
        n.textContent = value;
        parent.appendChild(n);
    }

    function coverNode(album, i) {
        var a = document.createElement('a');
        a.className = 'album';
        a.href = '#album-' + (i + 1);
        var cover = document.createElement('span');
        cover.className = 'album-cover';
        var src = mediaUrl(album.cover || (album.photos || [])[0]);
        if (src) cover.appendChild(makePhoto(src, '', function () { this.remove(); }));
        var cap = document.createElement('span');
        cap.className = 'album-cap';
        text(cap, 'b', album.title);
        text(cap, 'span', album.date);
        a.append(cover, cap);
        a.addEventListener('click', function (e) {
            if (e.metaKey || e.ctrlKey || e.shiftKey) return;
            e.preventDefault();
            history.pushState({ album: true }, '', a.hash);
            sync();
        });
        return a;
    }

    // 照片由左到右依序排進各欄，順序和放大檢視時一致
    function layout() {
        var cols = [];
        for (var c = 0; c < (wide.matches ? 3 : 2); c++) cols.push(document.createElement('div'));
        list.forEach(function (p, i) {
            var b = document.createElement('button');
            b.type = 'button';
            b.setAttribute('aria-label', '放大第 ' + (i + 1) + ' 張');
            b.appendChild(makePhoto(p.src, p.alt, function () {
                list.splice(list.indexOf(p), 1);
                b.remove();
            }));
            b.addEventListener('click', function () { openViewer(list, list.indexOf(p)); });
            cols[i % cols.length].appendChild(b);
        });
        wall.replaceChildren.apply(wall, cols);
    }

    // 依網址開關相簿
    function sync() {
        var m = location.hash.match(/^#album-(\d+)$/);
        var n = m && albums[m[1] - 1] ? Number(m[1]) : 0;
        if (!n) { shown = 0; if (sheet.open) sheet.close(); return; }
        if (n === shown) return;
        shown = n;
        var album = albums[n - 1];
        document.getElementById('sheetTitle').textContent = album.title || '';
        document.getElementById('sheetDate').textContent = album.date || '';
        list = (album.photos || []).map(mediaUrl).filter(Boolean).map(function (src, i) {
            return { src: src, alt: (album.title || '照片') + ' ' + (i + 1) };
        });
        layout();
        if (!sheet.open) sheet.showModal();
        sheet.scrollTop = 0;
    }

    document.getElementById('sheetClose').innerHTML = ICONS.close;
    document.getElementById('sheetClose').addEventListener('click', function () { sheet.close(); });
    sheet.addEventListener('close', function () {
        if (!shown) return;
        shown = 0;
        if (history.state && history.state.album) history.back();
        else history.replaceState(null, '', location.pathname + location.search);
    });
    wide.addEventListener('change', function () { if (shown) layout(); });
    window.addEventListener('popstate', sync);

    loadContent('data/photography.json').then(function (data) {
        albums = data.albums || [];
        if (!albums.length) { root.textContent = '即將展出'; return; }
        root.replaceChildren.apply(root, albums.map(coverNode));
        sync();
    }).catch(function (e) {
        console.error(e);
        root.textContent = LOAD_ERROR;
    });
})();
