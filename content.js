const disable_redirect = () => {
    // 1. Chặn việc thay đổi URL trực tiếp
    window.onbeforeunload = function () { return "Chặn chuyển trang!"; };

    // 2. Vô hiệu hóa các hàm điều hướng của trình duyệt
    Object.defineProperty(window, 'location', {
        configurable: false,
        writable: false,
        value: window.location
    });

    // 3. Chặn tất cả các sự kiện click có ý định chuyển hướng
    window.addEventListener('click', function (e) {
        e.stopPropagation();
    }, true);

};

chrome.storage.local.get(['disableOpenTabOptions'], ({ disableOpenTabOptions }) => {
    if (disableOpenTabOptions?.status) {
        disable_redirect();
    }
});
