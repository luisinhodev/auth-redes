import { onRefreshToken } from "./helpers/onRefreshToken.js"

const $ = e => document.querySelector(e)

// Logout Button
const btnLogout = $('.btn-logout')
const onLogout = async () => {
  // console.log('hols')
  try {
    await fetch('/api/logout', {
      method: 'POST',
      credentials: 'include',
    })
    window.location.href = '/login'
  } catch (error) {
    console.log(error)
    // window.location.href = '/'
  }
}
btnLogout.addEventListener('click', onLogout)



// if (window.location.hash === "#_=_"){
//     history.replaceState
//         ? history.replaceState(null, null, window.location.href.split("#")[0])
//         : window.location.hash = "";
// }
// window.addEventListener('load', () => {
//   if (window.location.hash == '#_=_') {
//     window.location.hash = ''; // for older browsers, leaves a # behind
//     // history.pushState('', document.title, window.location.pathname); // nice and clean
//     // e.preventDefault(); // no page reload
//   }
// })

// Refresh Token
onRefreshToken()
