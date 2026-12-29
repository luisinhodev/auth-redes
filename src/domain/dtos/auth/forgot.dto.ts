import { validate } from "../../../config"

export class ForgotDto {
  private constructor(
    public email: string,
  ) {}

  static create(obj: { [ key: string ]: any }): [ string?, ForgotDto? ] {
    const { email } = obj

    if ( !email ) return ['Falta el Correo.']
    if ( !validate.email( email ) ) return ['Correo no valido.']

    return [ undefined, new ForgotDto( email ) ]
  }
}
