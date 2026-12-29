import { handleEyes } from "../helpers/handleEyes.js"
import { ValidateInput } from '../helpers/validateInput.handle.js'
import { validate } from '../utils/validate.js'

const $ = e => document.querySelector(e)
const $$ = selector => document.querySelectorAll(selector)

// Open or Close eyes inputs
const eyeNew = $('#btn-eyes-new')
const eyeConfirm = $('#btn-eyes-confirm')
const inputPasswordNew = $('#field-password-new')
const inputPasswordConfirm = $('#field-password-confirm')

eyeNew.addEventListener('click', () => handleEyes(eyeNew, inputPasswordNew))
eyeConfirm.addEventListener('click', () => handleEyes(eyeConfirm, inputPasswordConfirm))

// Validation
const inputs = $$('#reset-form input')
const validateForm = (e) => {
  switch (e.target.name) {
    case 'password':
      ValidateInput.test(validate.passwordModerate, e.target, e.target.name)
      ValidateInput.validatedPassEqual()
      break
    case 'confirmPassword':
      ValidateInput.validatedPassEqual()
      break
  }
}

inputs.forEach(input => {
  input.addEventListener('keyup', validateForm)
  input.addEventListener('blur', validateForm)
})
