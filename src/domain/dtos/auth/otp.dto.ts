export class OtpDto {
  private constructor(
    public otp: string
  ) {}

  static create(obj: { [ key: string ]: any }): [ string?, OtpDto? ] {
    const { otp } = obj
    console.log(otp)

    if ( !otp ) return ['Falta el código OTP']
    if ( typeof otp !== 'string' ) return ['El código OTP tiene que ser una cadena']

    return [ undefined, new OtpDto( otp ) ]
  }
}
