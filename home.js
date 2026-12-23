/* 首頁左側的照片輪播（照片清單在 data/home.json） */
(function () {
    var INTERVAL = 6000;   // 每張停留毫秒數
    var PAUSE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14"/></svg>';
    var PLAY = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>';
    var stage = document.getElementById('stage');
    var dots = document.getElementById('dots');
    var frame = document.getElementById('frame');
    var photos = [], cur = 0, timer = null;
    var playing = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // 輪到時才載入，避免一次下載全部照片
    function load(i) {
        var p = photos[(i + photos.length) % photos.length];
        if (!p.img.src) p.img.src = p.src;
    }

    function show(i) {
        if (!photos.length) return;
        cur = (i + photos.length) % photos.length;
        load(cur);
        load(cur + 1);
        photos.forEach(function (p, n) {
            p.img.classList.toggle('on', n === cur);
            p.img.setAttribute('aria-hidden', n !== cur);
            if (n === cur) p.dot.setAttribute('aria-current', 'true');
            else p.dot.removeAttribute('aria-current');
        });
    }

    function run() {
        clearInterval(timer);
        if (playing && photos.length > 1) timer = setInterval(function () { if (!document.hidden) show(cur + 1); }, INTERVAL);
    }

    function add(src, i) {
        var p = { src: src, img: new Image(), dot: document.createElement('button') };
        p.img.alt = '作品照片 ' + (i + 1);
        p.img.onerror = function () {   // 載入失敗的照片自動略過
            var n = photos.indexOf(p);
            photos.splice(n, 1);
            p.img.remove();
            p.dot.remove();
            show(n < cur ? cur - 1 : cur);
        };
        p.dot.type = 'button';
        p.dot.className = 'dot';
        p.dot.setAttribute('aria-label', '第 ' + (i + 1) + ' 張');
        p.dot.addEventListener('click', function () { show(photos.indexOf(p)); run(); });
        photos.push(p);
        stage.appendChild(p.img);
        dots.appendChild(p.dot);
    }

    loadContent('data/home.json').then(function (data) {
        (data.photos || []).map(mediaUrl).filter(Boolean).forEach(add);
        if (photos.length > 1) {
            var toggle = document.createElement('button');
            toggle.type = 'button';
            toggle.className = 'icon';
            var paint = function () {
                toggle.innerHTML = playing ? PAUSE : PLAY;
                toggle.setAttribute('aria-label', playing ? '暫停輪播' : '播放輪播');
            };
            toggle.addEventListener('click', function () { playing = !playing; paint(); run(); });
            paint();
            dots.appendChild(toggle);
        } else {
            dots.style.visibility = 'hidden';
        }
        show(0);
        run();
    }).catch(function (e) { console.error(LOAD_ERROR, e); });

    frame.addEventListener('mouseenter', function () { clearInterval(timer); });
    frame.addEventListener('mouseleave', run);
})();
