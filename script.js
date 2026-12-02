(function () {
  document.documentElement.classList.add('js');

  // Experience, counted from June 2024 so the number stays current.
  var start = new Date(2024, 5, 1);
  var now = new Date();
  var months = (now.getFullYear() - start.getFullYear()) * 12 + (now.getMonth() - start.getMonth());
  if (months > 0) {
    var halfYears = Math.floor(months / 6) / 2;
    var text = halfYears >= 1
      ? (halfYears % 1 === 0 ? halfYears.toFixed(0) : halfYears.toFixed(1)) + (halfYears === 1 ? ' year' : ' years')
      : months + ' months';
    var el = document.getElementById('exp-years');
    if (el) el.textContent = text;
  }

  // Hide résumé links if the PDF isn't in the repo.
  var resume = document.querySelector('.resume-link');
  if (resume && window.fetch && location.protocol.indexOf('http') === 0) {
    fetch(resume.getAttribute('href'), { method: 'HEAD' })
      .then(function (r) { if (!r.ok) document.body.classList.add('no-resume'); })
      .catch(function () { document.body.classList.add('no-resume'); });
  } else if (location.protocol === 'file:') {
    // Can't check from a local file; links still point to the PDF.
  }

  // Copy email
  document.querySelectorAll('.copy').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var value = btn.getAttribute('data-copy');
      var done = function () {
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = 'Copy'; }, 1800);
      };
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(done, function () { btn.textContent = 'Press ⌘C'; });
      }
    });
  });

  // Draw the result bars once, when they come into view.
  var bars = document.querySelector('.bars');
  if (bars) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { bars.classList.add('in'); io.disconnect(); }
        });
      }, { threshold: 0.4 });
      io.observe(bars);
    } else {
      bars.classList.add('in');
    }
  }
})();
