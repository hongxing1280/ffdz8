
(function () {
  "use strict";

  // ==============================
  // 统一跳转地址配置
  // ==============================
  const LINK_CONFIG = {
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

  // ==============================
  // 统一跳转函数
  // ==============================
  function goLink(type, target) {
    const config = LINK_CONFIG[type];

    if (!config || !config[target]) {
      console.error("跳转地址不存在:", type, target);
      return;
    }

    // 用户点击触发，打开新标签
    const newWindow = window.open(
      config[target],
      "_blank"
    );

    // 处理浏览器拦截新窗口的情况
    if (newWindow) {
      newWindow.opener = null;
    }
  }

  // ==============================
  // 统一监听所有入口按钮
  // ==============================
  document.addEventListener("click", function (e) {
    const btn = e.target.closest(".card-actions a[data-link]");

    if (!btn) return;

    // 只处理网页和APP按钮
    if (
      !btn.classList.contains("btn-web") &&
      !btn.classList.contains("btn-app")
    ) {
      return;
    }

    e.preventDefault();

    const type = btn.getAttribute("data-link");

    const target = btn.classList.contains("btn-app")
      ? "app"
      : "web";

    goLink(type, target);
  });

})();
