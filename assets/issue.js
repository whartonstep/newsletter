// Turns a plain Markdown issue into the Resource Hub look:
//  - wraps everything under each "## Section" in a bordered cell
//  - builds the "In this issue" contents box from the headings
(function () {
  document.querySelectorAll('.issue-body').forEach(function (body) {
    // A line that is entirely bold, right under an item title, is its date/place line.
    body.querySelectorAll('h3 + p').forEach(function (p) {
      var s = p.querySelector(':scope > strong');
      if (s && s.textContent.trim() === p.textContent.trim()) p.classList.add('when');
    });

    var h2s = Array.prototype.slice.call(body.querySelectorAll(':scope > h2'));
    if (!h2s.length) return;

    h2s.forEach(function (h2) {
      var sec = document.createElement('section');
      var n = h2.nextSibling;
      while (n && !(n.nodeType === 1 && n.tagName === 'H2')) {
        var next = n.nextSibling;
        sec.appendChild(n);
        n = next;
      }
      h2.after(sec);
    });

    var toc = document.createElement('nav');
    toc.className = 'toc';
    toc.setAttribute('aria-label', 'In this issue');
    var title = document.createElement('div');
    title.className = 'toc-title';
    title.textContent = 'In this issue';
    var ol = document.createElement('ol');
    body.querySelectorAll('h2, h3').forEach(function (h, i) {
      if (!h.id) h.id = 'item-' + i;
      var li = document.createElement('li');
      li.className = h.tagName === 'H2' ? 'toc-section' : 'toc-item';
      var a = document.createElement('a');
      a.href = '#' + h.id;
      a.textContent = h.textContent;
      if (h.classList.contains('new')) a.style.fontWeight = '700';
      li.appendChild(a);
      ol.appendChild(li);
    });
    toc.append(title, ol);
    body.before(toc);
  });

  // Click a flyer or photo to see it full size.
  var box = document.createElement('dialog');
  box.className = 'lightbox';
  var big = document.createElement('img');
  box.appendChild(big);
  document.body.appendChild(box);
  box.addEventListener('click', function () { box.close(); });
  document.querySelectorAll('a.zoom').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (!box.showModal) return;
      e.preventDefault();
      big.src = a.href;
      big.alt = (a.querySelector('img') || {}).alt || '';
      box.showModal();
    });
  });
})();
