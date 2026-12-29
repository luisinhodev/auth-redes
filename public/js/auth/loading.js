window.addEventListener('load', (e) => {
  if (window.location.hash == '#_=_') {
    window.location.hash = ''; // for older browsers, leaves a # behind
    history.pushState(null, null, window.location.pathname); // nice and clean
    e.preventDefault(); // no page reload
    window.location = '/'
  }
  window.location = '/'
})
