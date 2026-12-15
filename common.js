// Shared <head> extras for every page.
// Stylesheets, fonts, charset, viewport and the saved-theme script
// (/Color/colorcli.js) are written directly in each page's <head> so the page
// renders styled on first paint; this only adds Open Graph tags.

function addMetaProp(prop, content) {
  const m = document.createElement('meta');
  m.setAttribute('property', prop);
  m.content = content;
  document.head.appendChild(m);
}

addMetaProp('og:type', 'website');
addMetaProp('og:image', '/Common/favicon.ico');
addMetaProp('og:url', document.location.href);

