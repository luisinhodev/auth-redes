
export const handleEyes = (btnEyes, inputPassword) => {
  let eyes = btnEyes.getAttribute('src')

  if (eyes.includes('/images/eyes-off.svg')) {
    inputPassword.setAttribute('type', 'text')
    btnEyes.setAttribute('src', '/images/eyes-on.svg')
  } else {
    btnEyes.setAttribute('src', '/images/eyes-off.svg')
    inputPassword.setAttribute('type', 'password')
  }
}
