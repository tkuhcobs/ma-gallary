/* 讀取 data/ 裡的內容檔（這些檔案由 Pages CMS 後台編輯） */
var LOAD_ERROR = '內容載入失敗，請重新整理頁面。（在電腦上直接雙擊 HTML 檔時無法讀取內容，請開啟線上網站）';

function loadContent(url) {
    // no-cache：每次向伺服器確認，更新後不會一直看到舊內容
    return fetch(url, { cache: 'no-cache' }).then(function (r) {
        if (!r.ok) throw new Error(url + ' ' + r.status);
        return r.json();
    });
}

// 後台存的路徑是 /works/a.jpg；網站放在子資料夾（/ma-gallary/），所以改成相對路徑
function mediaUrl(path) {
    if (!path) return '';
    if (/^(https?:)?\/\//i.test(path)) return path;
    return path.replace(/^\/+/, '').split('/').map(encodeURIComponent).join('/');
}

// 建立照片：載入後淡入，載入失敗時呼叫 onFail
function makePhoto(src, alt, onFail) {
    var img = new Image();
    img.className = 'photo';
    img.alt = alt;
    img.loading = 'lazy';
    img.onload = function () { img.classList.add('in'); };
    if (onFail) img.onerror = onFail;
    img.src = src;
    return img;
}
