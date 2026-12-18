// Smartsupp Live Chat loader.
// The key is Smartsupp's public widget key (Dashboard > Settings > Chat widget).
// It is visible in the page source, not a secret. This file only loads the
// widget; it does not touch wallet code, the RPC proxy or any site data.
(function () {
  var SMARTSUPP_KEY = "2f97beb9e4e795e85479b5a68e181af0b1ba254a";

  // Never initialize the widget twice, even if the loader is included again.
  if (window.__usolSmartsuppLoaded || window.smartsupp) return;
  window.__usolSmartsuppLoaded = true;

  var settings = (window._smartsupp = window._smartsupp || {});
  settings.key = SMARTSUPP_KEY;

  var script = document.createElement("script");
  script.type = "text/javascript";
  script.charset = "utf-8";
  script.async = true;
  script.src = "https://www.smartsuppchat.com/loader.js?";
  document.head.appendChild(script);
})();
