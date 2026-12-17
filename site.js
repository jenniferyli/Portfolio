// Local time in the corner, refreshed on the minute.
(function () {
  var el = document.querySelector('.clock time');
  if (!el) return;
  var fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', hour: 'numeric', minute: '2-digit' });
  function tick() {
    el.textContent = fmt.format(new Date()).toLowerCase();
    setTimeout(tick, 60000 - (Date.now() % 60000));
  }
  tick();
  el.parentElement.hidden = false;
})();
