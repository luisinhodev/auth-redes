
const $ = e => document.querySelector(e)
const $$ = e => document.querySelectorAll(e)

// Resend mail verify
const btnResend = $('#btn-resend-verify')
const message = $('#message')
const containerMessage = $('#container-msg')
const icons = $$('.img-verify')

const setIcons = (src) => {
  icons.forEach(icon => {
    icon.setAttribute('src', src)
  })
}

const onResendMailVerify = async () => {
  try {
    btnResend.textContent = 'Enviando...'
    const resp = await fetch('/verify-refresh/resend-verify', {
      method: 'POST'
    })
    const data = await resp.json()

    if (resp.ok) {
      btnResend.textContent = 'Reenviar verificacíon de cuenta'
      containerMessage.classList.add('flex')
      containerMessage.classList.remove('hidden')
      setIcons('/images/check.svg')
      message.textContent = data.msg
      message.classList.add('text-green-500')
      message.classList.remove('text-red-500')
      setTimeout(() => {
        containerMessage.classList.add('hidden')
        containerMessage.classList.remove('flex')
      }, 4000)
    } else {
      btnResend.textContent = 'Reenviar verificacíon de cuenta'
      containerMessage.classList.add('flex')
      containerMessage.classList.remove('hidden')
      setIcons('/images/error.svg')
      message.classList.add('text-red-500')
      message.classList.remove('text-green-500')
      message.textContent = data.error
      setTimeout(() => {
        containerMessage.classList.add('hidden')
        containerMessage.classList.remove('flex')
      }, 4000)
    }
  } catch (error) {
    console.log(error)
  }
}

btnResend.addEventListener('click', onResendMailVerify)
