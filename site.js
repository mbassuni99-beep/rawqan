// Language only: Arabic unless the visitor chose English. Nothing is sent anywhere.
(function () {
  var root = document.documentElement;
  function set(l) { root.lang = l; root.dir = l === 'ar' ? 'rtl' : 'ltr'; }
  var saved = null; try { saved = localStorage.getItem('lang'); } catch (e) {}
  set(saved === 'en' ? 'en' : 'ar');
  document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('lang').addEventListener('click', function () {
      var l = root.lang === 'ar' ? 'en' : 'ar'; set(l);
      try { localStorage.setItem('lang', l); } catch (e) {}
    });
  });
})();
