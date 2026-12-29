"use strict";

// Smartsupp Live Chat.
// One shared loader, included by every page, so the chat widget is available
// site-wide without repeating the vendor snippet in each document. The guards
// keep the remote loader from being injected twice if this file is ever
// included more than once on the same page.

(function (document) {
  const SMARTSUPP_KEY = "2f97beb9e4e795e85479b5a68e181af0b1ba254a";

  if (window.__smartsuppLoaderRequested) return;
  window.__smartsuppLoaderRequested = true;

  window._smartsupp = window._smartsupp || {};
  window._smartsupp.key = SMARTSUPP_KEY;

  if (window.smartsupp) return;

  const queue = (window.smartsupp = function () {
    queue._.push(arguments);
  });
  queue._ = [];

  const firstScript = document.getElementsByTagName("script")[0];
  const loader = document.createElement("script");
  loader.type = "text/javascript";
  loader.charset = "utf-8";
  loader.async = true;
  loader.src = "https://www.smartsuppchat.com/loader.js?";
  firstScript.parentNode.insertBefore(loader, firstScript);
})(document);
