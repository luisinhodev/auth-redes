import { ValidateInput } from '../helpers/validateInput.handle.js'
import { validate } from '../utils/validate.js'

const $$ = selector => document.querySelectorAll(selector)
const $ = selector => document.querySelector(selector)

const inputs = $$('#register-form input')
const btnRegister = $('#btn-register')
const form = $('#register-form')

const validateForm = (e) => {
  switch (e.target.name) {
    case 'username':
      ValidateInput.test(validate.name, e.target, e.target.name)
      break
    case 'email':
      ValidateInput.test(validate.email, e.target, e.target.name)
      break
    case 'password':
      ValidateInput.test(validate.passwordModerate, e.target, e.target.name)
      break
  }
}

inputs.forEach(input => {
  input.addEventListener('keyup', validateForm)
  input.addEventListener('blur', validateForm)
})

form.addEventListener('submit', () => btnRegister.disabled = true)
