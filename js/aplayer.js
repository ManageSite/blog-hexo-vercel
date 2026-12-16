(function () {
  function hideLyrics() {
    var lrcButton = document.querySelector('.aplayer-icon-lrc');
    if (!lrcButton) return false;
    setTimeout(function () {
      lrcButton.click();
    }, 1);
    return true;
  }

  if (hideLyrics()) return;

  var observer = new MutationObserver(function () {
    if (hideLyrics()) {
      observer.disconnect();
      clearTimeout(timeoutId);
    }
  });

  var target = document.body || document.documentElement;
  if (target) {
    observer.observe(target, { childList: true, subtree: true });
  }

  var timeoutId = setTimeout(function () {
    observer.disconnect();
  }, 10000);
})();
