(function() {

    function noCopy(e) {
        return false;
    }

    function reEnable(){
        return true;
    }
    document.onselectstart = new Function ("return false");

    if (window.sidebar) {
        document.onmousedown=noCopy
        document.onclick=reEnable
    }

})();
