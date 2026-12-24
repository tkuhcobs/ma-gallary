/* Artwork / Visual Diary / Editing Studies 共用的展覽版型
 * 用法：<script src="works.js" data-src="data/artwork.json"></script>（先載入 content.js 和 viewer.js） */
(function () {
    var src = document.currentScript.getAttribute('data-src');
    var root = document.getElementById('works');

    function el(tag, cls, text) {
        var n = document.createElement(tag);
        if (cls) n.className = cls;
        if (text) n.textContent = text;
        return n;
    }

    function youTubeId(s) {
        s = String(s || '').trim();
        var m = s.match(/(?:youtu\.be\/|\/(?:embed|shorts|live|v)\/|[?&]v=)([\w-]{11})/) || s.match(/^([\w-]{11})$/);
        return m ? m[1] : '';
    }

    // Unsplash 的網址帶有寬度，小圖換成大圖才不會模糊
    function large(url) {
        return /^https:\/\/images\.unsplash\.com\//.test(url) ? url.replace(/([?&]w=)\d+/, '$11600') : url;
    }

    function workNode(item) {
        var node = el('article', 'work');
        var media = el('div', 'work-media');
        var photos = (item.photos || []).map(mediaUrl).filter(Boolean);
        if (!photos.length) photos = [large(mediaUrl(item.image || item.imageUrl))].filter(Boolean);

        var list = photos.map(function (p) { return { src: p, alt: item.title || '' }; });
        list.slice().forEach(function (p) {
            var b = el('button');
            b.type = 'button';
            b.setAttribute('aria-label', '放大：' + p.alt);
            b.appendChild(makePhoto(p.src, p.alt, function () {
                list.splice(list.indexOf(p), 1);
                b.remove();
            }));
            b.addEventListener('click', function () { openViewer(list, list.indexOf(p)); });
            media.appendChild(b);
        });

        (item.videos || []).map(mediaUrl).filter(Boolean).forEach(function (src) {
            var v = el('video');
            v.controls = true;
            v.playsInline = true;
            v.preload = 'metadata';   // 先只讀取畫面和長度，按播放才下載整支影片
            v.setAttribute('aria-label', (item.title || '') + '（影片）');
            v.onerror = function () { v.replaceWith(el('p', 'text', '這支影片無法播放')); };
            v.src = src;
            media.appendChild(v);
        });

        var yt = youTubeId(item.youtube);
        if (yt) {
            var f = el('iframe');
            f.loading = 'lazy';
            f.title = (item.title || '') + '（影片）';
            f.allow = 'accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
            f.referrerPolicy = 'strict-origin-when-cross-origin';
            f.allowFullscreen = true;
            f.src = 'https://www.youtube.com/embed/' + yt;
            media.appendChild(f);
        }

        var label = el('div', 'label');
        label.appendChild(el('h2', '', item.title));
        if (item.subtitle) label.appendChild(el('p', 'when', item.subtitle));
        if (item.description) label.appendChild(el('p', 'text', item.description));
        node.append(media, label);
        return node;
    }

    // 還沒有作品：牆上掛一個空畫框
    function emptyNode() {
        var node = el('div', 'work');
        var label = el('div', 'label');
        label.appendChild(el('h2', '', '即將展出'));
        node.append(el('div', 'empty-frame'), label);
        return node;
    }

    loadContent(src).then(function (data) {
        var items = data.items || [];
        root.replaceChildren.apply(root, items.length ? items.map(workNode) : [emptyNode()]);
    }).catch(function (e) {
        console.error(e);
        root.replaceChildren(el('p', '', LOAD_ERROR));
    });
})();
