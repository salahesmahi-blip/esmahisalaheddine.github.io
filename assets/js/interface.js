/* Interface: scroll animations and links to files in docs/ */
(function () {
  "use strict";

  // Order numbers used by the CSS to animate items one after the other
  document.querySelectorAll('.nav-menu ul, .social-links').forEach(function (list) {
    Array.from(list.children).forEach(function (item, i) {
      item.style.setProperty('--i', i);
    });
  });

  // Blocks appear when they enter the screen
  var selector = '.section-text, .topic, .section-actions, .ppp-statement, .ppp-card-col, .ppp-skills';
  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      var order = 0;
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.style.setProperty('--delay', (order++ * 0.08) + 's');
          entry.target.classList.add('is-visible');
        } else if (!entry.target.closest('.section-show')) {
          // The tab was closed: ready to play again next time
          entry.target.classList.remove('is-visible');
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll(selector).forEach(function (block) {
      block.classList.add('reveal-ready');
      observer.observe(block);
    });
  }

  // A link to docs/ is switched off while its file does not exist.
  // It turns on by itself once the file is added.
  document.querySelectorAll('a[href^="docs/"]').forEach(function (link) {
    fetch(link.href, { method: 'HEAD' }).then(function (response) {
      if (response.status === 404) {
        link.classList.add('is-missing');
        link.removeAttribute('href');
      }
    }).catch(function () { /* offline or opened without a server: keep the link */ });
  });
})();
