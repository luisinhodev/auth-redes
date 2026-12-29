export const script = {
  loading: `
    <div style="
      display: flex;
      min-height: 90vh;
      place-content: center;
      place-items: center;
    ">
      <div style="
        background-color: #fff;
        width: 100px;
        height: 100px;
        border-radius: 50%;
        border: 5px solid #fff;
        border-bottom: 5px solid #000;
        border-top: 5px solid #000;
        animation: loading 2s linear infinite;
      "></div>
    </div>
    <style>
        @keyframes loading {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
    </style>
    <script>
      window.addEventListener('load', (e) => {
        if (window.location.hash == '#_=_') {
          window.location.hash = ''; // for older browsers, leaves a # behind
          history.pushState(null, null, window.location.pathname); // nice and clean
          e.preventDefault(); // no page reload
          window.location = '/'
        } else {
          window.location = '/'
        }
      })
    </script>
  `
}
