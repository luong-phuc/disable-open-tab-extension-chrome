
var isBlockNewTab = false;
var isBlockNewWindow = false;

chrome.storage.local.get(['disableOpenTabOptions'], (data) => {
    if (data.disableOpenTabOptions != undefined) {
        isBlockNewTab = data.disableOpenTabOptions.status;
    }
});

chrome.storage.local.get(['disableOpenWindowOptions'], (data) => {
    if (data.disableOpenWindowOptions != undefined) {
        isBlockNewWindow = data.disableOpenWindowOptions.status;
    }
});

// https://developer.chrome.com/docs/extensions/reference/tabs/#method-remove
chrome.tabs.onCreated.addListener((tab) => created(tab));

async function created(tab) {
    console.log(`TAB open : ${tab.id}`);
    console.log(tab);
    let result = validateCheck(tab);
    console.log(result);

    if (result[0] == true) {
        switch (result[1]) {
            case "window":
                console.log("Disable window " + tab.windowId);
                await chrome.windows.remove(tab.windowId);
                break;
            case "tab":
            default:
                console.log("Disable tab " + tab.id);
                await chrome.tabs.remove(tab.id);
        }
    }
}

chrome.storage.onChanged.addListener(function (changes, namespace) {
    for (let [key, { oldValue, newValue }] of Object.entries(changes)) {
        if (key == "disableOpenTabOptions") {
            isBlockNewTab = newValue.status;
        }

        if (key == "disableOpenWindowOptions") {
            isBlockNewWindow = newValue.status;
        }
    }
});

function checkNewTab(tab) {
    if (tab.pendingUrl == undefined) {
        console.log("Remove tab not found pendingUrl");
        return true;
    }

    return false;
}

function checkNewWindow(tab) {
    if (tab.openerTabId == undefined) {
        if (tab.pendingUrl == undefined) {
            console.log("Remove tab not found pendingUrl");
            return true;
        }
    }


    return false;
}

function validateCheck(tab) {
    // if(tab.pendingUrl == "chrome://newtab/") {
    //     console.log("Don't check open newtab/");
    //     return [false, ""];
    // }

    if (isBlockNewTab == true && checkNewTab(tab) == true) {
        return [true, "tab"];
    }

    if (isBlockNewWindow == true && checkNewWindow(tab) == true) {
        return [true, "window"];
    }

    return [false, ""];
}
