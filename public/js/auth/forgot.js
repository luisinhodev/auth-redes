import { ValidateInput } from '../helpers/validateInput.handle.js'
import { validate } from '../utils/validate.js'

const $ = e => document.querySelector(e)

const btnBackToLogin = $('#btn-forgot-back')
btnBackToLogin.addEventListener('click', () => window.location = '/login')

// validation form
const input = $('#forgot-form input')

const validateForm = (e) => {
  ValidateInput.test(validate.email, e.target, e.target.name)
}

input.addEventListener('keyup', validateForm)
input.addEventListener('blur', validateForm)
