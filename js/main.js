(function () {
    function isValidLink(link) {
        return /^https?:\/\/[^\s\/$.?#][^\s]*$/i.test(link);
    }

    function promptLink() {
        var link = null;
        while (true) {
            link = prompt("Link (e.g. https://example.com)");
            if (!link) { return "#"; }
            link = link.trim();
            if (isValidLink(link)) { return link; }
            alert("Please enter a valid link starting with http:// or https://");
        }
    }

    function loadText() {
        var urlForDummies = document.querySelector("#url-for-dummies")
          , titleConf = document.querySelector("#title-conf")
          , title = Url.queryString("title") || "Anything"
          , src = Url.queryString("link") || "#"
          ;
        document.title = (titleConf.textContent = decodeURIComponent(title)) + " for Dummies"
        src = decodeURIComponent(src);
        urlForDummies.href = isValidLink(src) ? src : "#";
    }

    function updateShareLinks() {
        var link = encodeURIComponent(location.href);
        document.querySelector(".share.facebook").href = "https://www.facebook.com/sharer/sharer.php?u=" + link;
        document.querySelector(".share.twitter").href = "http://twitter.com/intent/tweet?text=" + encodeURIComponent(decodeURIComponent(Url.queryString("title")) + " for dummies #FORDUMMIES") + "&url=" + link;
        document.querySelector(".share.gplus").href = "https://plus.google.com/share?url=" + link;
    }

    function checkHash() {
        var hash = location.hash.substring(1)
          , title = null
          , link = null
          ;

        if (hash === "create") {
            Url.updateSearchParam("title", prompt("Title") || "Anything");
            Url.updateSearchParam("link", promptLink());
        }

        location.hash = "";
        loadText();
        updateShareLinks();
    }

    window.addEventListener("load", function () {
       loadText();
       checkHash();
    });

    window.addEventListener("hashchange", checkHash);
})();
