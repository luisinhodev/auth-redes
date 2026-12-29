const $ = selector => document.querySelector(selector)

export class ValidateInput {
  static test = (exp, input, name) => {
    if (!exp(input.value)) {
      $(`#field-${ name } label`).classList.add('text-error')
      $(`#field-${ name } input`).style.border = '1px solid #f61f1f'
      $(`#field-${ name } input`).classList.remove('border-black')
      $(`#field-${ name } p`).classList.remove('hidden')
    } else {
      $(`#field-${ name } label`).classList.remove('text-error')
      $(`#field-${ name } input`).removeAttribute('style')
      $(`#field-${ name } input`).classList.add('border-black')
      $(`#field-${ name } p`).classList.add('hidden')
    }
  }

  static isEmpty = (input, name) => {
    if (!input.value) {
      $(`#field-${ name } label`).classList.add('text-error')
      $(`#field-${ name } input`).style.border = '1px solid #f61f1f'
      $(`#field-${ name } input`).classList.remove('border-black')
      $(`#field-${ name } p`).classList.remove('hidden')
    } else {
      $(`#field-${ name } label`).classList.remove('text-error')
      $(`#field-${ name } input`).removeAttribute('style')
      $(`#field-${ name } input`).classList.add('border-black')
      $(`#field-${ name } p`).classList.add('hidden')
    }
  }

  static isEmptyOtp = (input, name) => {
    if (!input.value) {
      $(`#${ name }`).style.backgroundColor = '#ffc9c9'
    } else {
      $(`#${ name }`).removeAttribute('style')
    }
  }

  static validatedPassEqual = () => {
    const form = document.getElementById('reset-form')
    const name = form.confirmPassword.name
    console.log(name)
    if (form.password.value.localeCompare(form.confirmPassword.value) !== 0) {
      $(`#field-${ name } label`).classList.add('text-error')
      $(`#field-${ name } input`).classList.remove('border-black')
      $(`#field-${ name } input`).style.border = '1px solid #f61f1f'
      $(`#field-${ name } p`).classList.remove('hidden')
    } else {
      $(`#field-${ name } label`).classList.remove('text-error')
      $(`#field-${ name } input`).removeAttribute('style')
      $(`#field-${ name } input`).classList.add('border-black')
      $(`#field-${ name } p`).classList.add('hidden')
    }
  }
}
