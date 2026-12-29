import { CustomError } from "../errors/custom.error"

export class UserEntity {
  constructor(
    public id: string,
    public name: string,
    public email: string,
    public password: string,
    public verify: boolean
  ) {}

  static fromObject( obj: { [key: string]: any }): UserEntity {
    const { id, name, email, password, verify } = obj

    if ( !id ) throw CustomError.badRequest('Missing id')
    if ( !name ) throw CustomError.badRequest('Missing name')
    if ( !email ) throw CustomError.badRequest('Missing email')
    if ( !password ) throw CustomError.badRequest('Missing password')
    if ( verify === undefined ) throw CustomError.badRequest('Missing verify')

    return new UserEntity(id, name, email, password, verify)
  }
}
