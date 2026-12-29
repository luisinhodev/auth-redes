import { ValidateInput } from "../helpers/validateInput.handle.js";
import { validate } from "../utils/validate.js";

const $ = e => document.querySelector(e)
const $$ = selector => document.querySelectorAll(selector)

/* OTP input code */
document.addEventListener("DOMContentLoaded", function (event) {

  function OTPInput() {
    const inputs = document.querySelectorAll('#otp > *[id]');
    for (let i = 0; i < inputs.length; i++) {
      inputs[i].addEventListener('keydown', function (event) {
        if (event.key === "Backspace") {
          inputs[i].value = '';
          if (i !== 0) inputs[i - 1].focus();
        } else {
          if (i === inputs.length - 1 && inputs[i].value !== '') {
            return true;
          } else if (event.keyCode > 47 && event.keyCode < 58) {
            inputs[i].value = event.key;
            if (i !== inputs.length - 1) inputs[i + 1].focus();
            event.preventDefault();
          } else if (event.keyCode > 64 && event.keyCode < 91) {
            inputs[i].value = String.fromCharCode(event.keyCode);
            if (i !== inputs.length - 1) inputs[i + 1].focus();
            event.preventDefault();
          }
        }
      });
    }

  }
  OTPInput();
});


// Resent otp
const btnResendOtp = $('#btn-resend-otp')
const onResendMailOtp = async () => {
  try {
    btnResendOtp.textContent = 'Enviando...'
    const resp = await fetch('/forgot-password/resend', {
      method: 'POST'
    })
    const data = await resp.json()
    console.log(data)

    if (resp.ok) {
      btnResendOtp.textContent = 'Vuelva a enviar'
      const success = $('.success-server')
      success.classList.remove('hidden')
      success.textContent = data.msg
      setTimeout(() => {
        success.classList.add('hidden')
      }, 4000)
    } else {
      btnResendOtp.textContent = 'Vuelva a enviar'
      const error = $('.err-server')
      error.classList.remove('hidden')
      error.textContent = data.error
      setTimeout(() => {
        error.classList.add('hidden')
      }, 4000)
    }
  } catch (error) {
    console.log(error)
  }
}

btnResendOtp.addEventListener('click', onResendMailOtp)

// #ffc9c9 - #ff5d5d
// Validation
const inputs = $$('#otp-form input')
console.log(inputs)

const validateForm = (e) => {
  switch (e.target.name) {
    case 'one':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
    case 'two':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
    case 'three':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
    case 'four':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
    case 'five':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
    case 'six':
      ValidateInput.isEmptyOtp(e.target, e.target.id)
      break
  }
}

inputs.forEach(input => {
  input.addEventListener('keyup', validateForm)
  input.addEventListener('blur', validateForm)
})



// const OTPInput = () => {
//   const inputs = document.querySelectorAll('#otp > *[id]');
// }
