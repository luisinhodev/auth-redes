import { validate } from "../../../config"

export class ResetPasswordDto {
  private constructor(
    public password: string,
    public confirmPassword: string
  ) {}

  static create(obj: { [ key: string ]: any }): [ string?, ResetPasswordDto? ] {
    const { password, confirmPassword } = obj

    if ( !password ) return ['Falta la contraseña']
    if ( !confirmPassword ) return ['Falta la contraseña confirmar']
    if ( !validate.passwordModerate( password ) ) return ['La contraseña debe incluir mayúsculas, minúsculas, números y debe tener más de 8 caracteres.']


    return [ undefined, new ResetPasswordDto( password, confirmPassword ) ]
  }
}
