/* Artwork / Visual Diary / Editing Studies 共用的展示列表
 * 用法：<script src="works.js" data-src="data/artwork.json"></script>（先載入 content.js） */
(function () {
    var src = document.currentScript.getAttribute('data-src');
    var container = document.getElementById('accordionContainer');
    var emptyState = document.getElementById('emptyState');
    var FALLBACK = 'https://placehold.co/600x400/E6E2DD/333130?text=No+Image';
    var items = [];
    var open = new Set([0]);   // 預設展開第一個

    function esc(s) {
        return String(s || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    }

    function youTubeId(s) {
        s = String(s || '').trim();
        var m = s.match(/(?:youtu\.be\/|\/(?:embed|shorts|live|v)\/|[?&]v=)([\w-]{11})/) || s.match(/^([\w-]{11})$/);
        return m ? m[1] : '';
    }

    function itemHtml(item, i) {
        var isOpen = open.has(i);
        var photos = (item.photos || []).map(mediaUrl);
        var thumb = mediaUrl(item.image || item.imageUrl) || photos[0] || FALLBACK;
        var yt = youTubeId(item.youtube);
        return `
            <div class="bg-white rounded-2xl border border-warm-200/80 shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden">
                <button type="button" data-toggle="${i}" aria-expanded="${isOpen}" class="w-full px-5 py-4 flex items-center justify-between text-left hover:bg-warm-50/50 transition-colors duration-200 cursor-pointer">
                    <div class="flex items-center space-x-4 min-w-0 pr-4">
                        <div class="w-12 h-12 md:w-14 md:h-14 rounded-xl overflow-hidden bg-warm-100 flex-shrink-0 border border-warm-200/50 relative">
                            <img src="${esc(thumb)}" alt="" onerror="this.onerror=null;this.src='${FALLBACK}'" class="w-full h-full object-cover transition-transform duration-500 hover:scale-105">
                        </div>
                        <div class="min-w-0">
                            ${item.subtitle ? `<span class="text-[10px] font-medium tracking-widest uppercase text-slate-400 block mb-0.5">${esc(item.subtitle)}</span>` : ''}
                            <h2 class="text-sm md:text-base font-medium text-slate-800 truncate">${esc(item.title)}</h2>
                        </div>
                    </div>
                    <div class="w-7 h-7 flex-shrink-0 rounded-full flex items-center justify-center border border-warm-200 text-slate-400 transition-transform duration-300 ${isOpen ? 'rotate-180 bg-slate-900 text-white border-slate-900' : ''}">
                        <i class="fa-solid fa-chevron-down text-xs"></i>
                    </div>
                </button>
                ${isOpen ? `<div class="border-t border-warm-100 p-5 md:p-8 bg-warm-50/30 space-y-6">
                    ${item.description ? `<p class="text-slate-600 text-sm md:text-base leading-relaxed whitespace-pre-line font-light">${esc(item.description)}</p>` : ''}
                    ${photos.map(function (p) { return `<figure class="mx-auto w-full max-w-xl bg-white border border-warm-200 p-2 md:p-3 shadow-[0_1px_3px_rgba(51,49,48,0.06)]"><img src="${esc(p)}" alt="${esc(item.title)}" loading="lazy" onerror="this.closest('figure').remove()" class="block w-full h-auto"></figure>`; }).join('')}
                    ${yt ? `<div class="relative w-full aspect-video rounded-xl overflow-hidden shadow-lg bg-black/5"><iframe class="absolute top-0 left-0 w-full h-full" src="https://www.youtube.com/embed/${yt}" title="${esc(item.title)}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe></div>` : ''}
                </div>` : ''}
            </div>`;
    }

    function render() {
        document.getElementById('itemCount').textContent = items.length;
        emptyState.classList.toggle('hidden', items.length > 0);
        container.innerHTML = items.map(itemHtml).join('');
    }

    container.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-toggle]');
        if (!btn) return;
        var i = Number(btn.getAttribute('data-toggle'));
        if (!open.delete(i)) open.add(i);
        render();
        container.querySelector('[data-toggle="' + i + '"]').focus();
    });
    document.getElementById('collapseAllBtn').addEventListener('click', function () { open.clear(); render(); });
    document.getElementById('expandAllBtn').addEventListener('click', function () { open = new Set(items.keys()); render(); });

    loadContent(src).then(function (data) {
        items = data.items || [];
        render();
    }).catch(function () { container.textContent = LOAD_ERROR; });
})();
