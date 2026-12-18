(function () {
  "use strict";

  var LINK_CONFIG = {
    lm: {
      web: "https://www.pkdmu.com/",
      app: "https://www.wesksf.com/"
    },
    "6t": {
      web: "https://www.vunhcr.com/",
      app: "https://www.yghbsl.com/"
    },
    ff: {
      web: "https://www.yghbsl.com/",
      app: "https://www.pkdmu.com/"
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
