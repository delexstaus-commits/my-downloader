function setUrl(url) {
    let cleanUrl = url.match(/(https?:\/\/[^\s]+)/g);
    if (cleanUrl) {
        document.getElementById('videoUrl').value = cleanUrl[0];
        startDownload();
    }
}

function startDownload() {
    let url = document.getElementById('videoUrl').value;
    if (url) {
        let id = "";
        if(url.includes("v=")) { id = url.split("v=")[1].split("&")[0]; }
        else if(url.includes("youtu.be/")) { id = url.split("youtu.be/")[1].split("?")[0]; }
        
        window.location.href = "https://www.y2mate.com/youtube/" + id;
    }
}
