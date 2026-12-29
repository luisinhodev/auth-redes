export class LoginDto {
  private constructor(
    public email: string,
    public password: string
  ) {}

  static create(obj: { [ key: string ]: any }): [ string?, LoginDto? ] {
    const { email, password } = obj

    if ( !email && !password ) ['Los campos son requeridos']
    if ( !email ) return ['Falta el Correo']
    if ( !password ) return ['Falta la Contraseña']

    return [ undefined, new LoginDto( email, password ) ]
  }
}
