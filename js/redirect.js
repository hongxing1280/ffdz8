(function () {
  "use strict";

  var LINK_CONFIG = {
    lm: {
      web: "https://www.qegofl.com/",
      app: "https://www.wajicl.com/"
    },
    "6t": {
      web: "https://www.vunhcr.com/",
      app: "https://www.rufozr.com/"
    },
    ff: {
      web: "https://www.vunhcr.com/",
      app: "https://www.wajicl.com/"
    }
  };

  var links = document.querySelectorAll("a[data-link][data-target]");
  for (var i = 0; i < links.length; i++) {
    var link = links[i];
    var group = LINK_CONFIG[link.getAttribute("data-link")];
    var url = group && group[link.getAttribute("data-target")];
    if (url) link.href = url;
  }
})();
