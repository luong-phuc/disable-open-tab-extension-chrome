var BlockNewTabSetting = (function () {

    // let enable = true;
    const ENABLE = "Remove New Tab";
    const DISABLE = "Accept New Tab";
    var disableOpenTabOptions = {
        status: false
    };

    function updateStatus(isEnable) {
        disableOpenTabOptions.status = isEnable;
        $('#checkBlockNewTab').attr("checked", isEnable);
        $("#checkBlockNewTabLabel").html(isEnable ? ENABLE : DISABLE);
        chrome.storage.local.set({ disableOpenTabOptions });
    }

    return {
        setStatus: (isEnable) => {
            updateStatus(isEnable);
        },
        reloadStatus: () => {
            chrome.storage.local.get(['disableOpenTabOptions'], (data) => {
                if (data.disableOpenTabOptions != undefined) {
                    disableOpenTabOptions = data.disableOpenTabOptions;
                }
                updateStatus(disableOpenTabOptions.status);
            });
        },
        ENABLE: ENABLE,
        DISABLE: DISABLE
    };

}());

var BlockNewWindowSetting = (function () {

    // let enable = true;
    const ENABLE = "Remove New Window";
    const DISABLE = "Accept New Window";
    var disableOpenWindowOptions = {
        status: false
    };

    function updateStatus(isEnable) {
        disableOpenWindowOptions.status = isEnable;
        $('#checkBlockNewWindow').attr("checked", isEnable);
        $("#checkBlockNewWindowLabel").html(isEnable ? ENABLE : DISABLE);
        chrome.storage.local.set({ disableOpenWindowOptions });
    }

    return {
        setStatus: (isEnable) => {
            updateStatus(isEnable);
        },
        reloadStatus: () => {
            chrome.storage.local.get(['disableOpenWindowOptions'], (data) => {
                if (data.disableOpenWindowOptions != undefined) {
                    disableOpenWindowOptions = data.disableOpenWindowOptions;
                }
                updateStatus(disableOpenWindowOptions.status);
            });
        },
        ENABLE: ENABLE,
        DISABLE: DISABLE
    };

}());

$(document).ready(function () {
    BlockNewTabSetting.reloadStatus();

    $('#checkBlockNewTab').change(function () {
        if ($(this).is(":checked")) {
            $("#checkBlockNewTabLabel").html(BlockNewTabSetting.ENABLE);
            BlockNewTabSetting.setStatus(true);
        } else {
            $("#checkBlockNewTabLabel").html(BlockNewTabSetting.DISABLE);
            BlockNewTabSetting.setStatus(false);
        }
    });

    BlockNewWindowSetting.reloadStatus();

    $('#checkBlockNewWindow').change(function () {
        if ($(this).is(":checked")) {
            $("#checkBlockNewWindowLabel").html(BlockNewWindowSetting.ENABLE);
            BlockNewWindowSetting.setStatus(true);
        } else {
            $("#checkBlockNewWindowLabel").html(BlockNewWindowSetting.DISABLE);
            BlockNewWindowSetting.setStatus(false);
        }
    });

});
