// The API reference was one long page; it is now an index (reference/API/) and a page per section (S-348).
// An old link such as reference/API/#fn-circle lands on the index's "Every name" line, which keeps that id and
// links to the name's page: follow it at once, so old links still go straight to the entry.
(function () {
  var id = decodeURIComponent(location.hash.slice(1));
  if (!id || !/\/reference\/API\/?$/.test(location.pathname)) return;
  var mark = document.getElementById(id);
  var link = mark && mark.parentElement && mark.parentElement.querySelector('a[href*="api/"]');
  if (link) location.replace(link.href);
})();
