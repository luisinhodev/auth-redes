import { ValidateInput } from "../helpers/validateInput.handle.js"

const $ = e => document.querySelector(e)
const $$ = selector => document.querySelectorAll(selector)

$('#btn-google').addEventListener('click', () => window.location = '/auth-redes/google' )
$('#btn-facebook').addEventListener('click', () => window.location = '/auth-redes/facebook' )
$('#btn-github').addEventListener('click', () => window.location = '/auth-redes/github' )
$('#btn-discord').addEventListener('click', () => window.location = '/auth-redes/discord' )

//validate form
const inputs = $$('#login-form input')
const validateForm = (e) => {
  switch (e.target.name) {
    case 'email':
      ValidateInput.isEmpty(e.target, e.target.name)
      break
    case 'password':
      ValidateInput.isEmpty(e.target, e.target.name)
      break
  }
}

inputs.forEach(input => {
  input.addEventListener('keyup', validateForm)
  input.addEventListener('blur', validateForm)
})
