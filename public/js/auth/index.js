import { handleEyes } from "../helpers/handleEyes.js"

const $ = e => document.querySelector(e)

// Close or Open Eyes
const btnEyes = $('#btn-eyes')
const inputPassword = $('#field-pass')

btnEyes.addEventListener('click', () => handleEyes(btnEyes, inputPassword))
