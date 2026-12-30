(function () {
  'use strict';

  var root = document.documentElement;

  try {
    root.classList.add('js');

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var seen = localStorage.getItem('mg-intro-seen');

    if (reduce || seen) {
      root.classList.add('intro-skip');
    } else {
      localStorage.setItem('mg-intro-seen', '1');
    }
  } catch (error) {
    root.classList.add('intro-skip');
  }
})();
