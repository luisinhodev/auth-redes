import { JwtAdapter } from "../../config"
import { prisma } from "../../data"
import { CustomError, UserEntity } from "../../domain"
import { getToken, SendEmail } from "../utils"

export class VerifyRefreshService {
  constructor() {}

  public verify = async (token: string = '') => {
    const decoded = await JwtAdapter.validateToken<{ id: number }>(token)
    if (!decoded) throw CustomError.anauthorized('Error al verificar la cuenta - reenvia el correo porfavor.')

    const user = await prisma.user.update({
      where: { id: decoded.id },
      data: { verify: true }
    })

    if (!user) throw CustomError.badRequest('Error al verificar la cuenta')

    const { password, ...userEntity } = UserEntity.fromObject(user)

    return {
      user: { ...userEntity },
      msg: 'Correo electrónico verificado correctamente.'
    }
  }

  public resendVerify = async (email: string) => {
    console.log(email)
    const user = await prisma.user.findUnique({
      where: { email }
    })
    if (!user) throw CustomError.badRequest('Usuario no existe con ese correo')

    try {
      const { accessToken, refreshToken } = await getToken<{ accessToken: string, refreshToken: string }>( user.id )

      const sendEmail = new SendEmail()
      await sendEmail.verifyUser( user, accessToken )

      return {
        msg: 'Reenviado correctamente.'
      }
    } catch (err) {
      // console.log(err)
      throw CustomError.internalServer('Internal Server Error')
    }
  }

  public refreshToken = async (token: string = '') => {
    if (!token) throw CustomError.anauthorized('Acceso denegado. token no refrescado')

    const decoded = await JwtAdapter.validateToken<{ id: number }>(token)
    if (!decoded) throw CustomError.anauthorized('token refesh no valido')

    const user = await prisma.user.findUnique({
      where: { id: decoded.id }
    })
    if (!user) throw CustomError.badRequest('Usuario no existe - refresh token')

    const { accessToken } = await getToken<{accessToken: string}>(user.id)

    const { password, ...userEntity } = UserEntity.fromObject(user)

    return {
      user: { ...userEntity },
      accessToken
    }
  }
}
