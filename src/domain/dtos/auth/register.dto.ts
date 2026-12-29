import { validate } from "../../../config"

export class RegisterDto {
  private constructor(
    public name: string,
    public email: string,
    public password: string
  ) {}

  static create(obj: { [ key: string ]: any }): [ string?, RegisterDto? ] {
    const { username: name, email, password } = obj

    if ( !name && !email && !password ) ['Los campos son requeridos']
    if ( !name ) return ['Falta el nombre']
    if ( !email ) return ['Falta el correo']
    if ( !password ) return ['Falta la contraseña']
    if ( !validate.name( name ) ) return ['El nombre debe tener más de 3 letras']
    if ( !validate.email( email ) ) return ['Conrreo no válido']
    if ( !validate.passwordModerate( password ) ) return ['La contraseña debe incluir mayúsculas, minúsculas, números y debe tener más de 8 caracteres.']

    return [ undefined, new RegisterDto( name, email, password ) ]
  }
}
