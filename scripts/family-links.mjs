// Callers supply the build's pinned copy of sites.json.
export function familyLinkPolicy(sites) {
  const hosts = new Set(sites.map(site => new URL(site.url).host));
  return function isFamilyLink(value, base) {
    if (typeof value !== 'string' || !value.trim()) return false;
    try {
      const url = new URL(value, base);
      return (url.protocol === 'https:' || url.protocol === 'http:') &&
        !url.username && !url.password && hosts.has(url.host);
    } catch {
      return false;
    }
  };
}

// Normalize only explicit new-window targets. Native modified clicks and
// context menus remain entirely under browser control.
export function observeFamilyLinks(root, isFamilyLink, base) {
  function update(link) {
    if (link.target.toLowerCase() === '_blank' && isFamilyLink(link.getAttribute('href'), base)) {
      link.removeAttribute('target');
    }
  }
  function scan(node) {
    if (node.matches?.('a[href][target]')) update(node);
    node.querySelectorAll?.('a[href][target]').forEach(update);
  }
  scan(root);
  const observer = new MutationObserver(records => {
    for (const record of records) {
      if (record.type === 'attributes') scan(record.target);
      else record.addedNodes.forEach(scan);
    }
  });
  observer.observe(root, {childList: true, subtree: true, attributes: true, attributeFilter: ['href', 'target']});
  return () => observer.disconnect();
}
