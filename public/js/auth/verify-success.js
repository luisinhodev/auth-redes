import { handleQueries } from "../helpers/handleParams.js"

const $ = e => document.querySelector(e)

//success
const success = handleQueries('success')
$('#success-server').textContent = success
