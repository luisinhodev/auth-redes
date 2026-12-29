import { Bcrypt } from "../../config"
import { prisma } from "../../data"
import { CustomError, LoginDto, UserEntity, RegisterDto } from "../../domain"
import { getToken, SendEmail } from "../utils"

export class AuthService {

  public async registerUser(registerDto: RegisterDto){
    const existsUser = await prisma.user.findFirst({
      where: { email: registerDto.email }
    })
    if ( existsUser ) throw CustomError.badRequest('El correo electrónico ya existe.')

    try {

      const user = await prisma.user.create({
        data: {...registerDto, password: Bcrypt.hash(registerDto.password)}
      })

      const { accessToken, refreshToken } = await getToken<{ accessToken: string, refreshToken: string }>( user.id )

      const sendEmail = new SendEmail()
      await sendEmail.verifyUser( user, accessToken )

      const { password, ...userEntiry } = UserEntity.fromObject(user)

      return {
        user: userEntiry,
        accessToken,
        refreshToken
      }
    } catch (err) {
      console.log(err)
      throw CustomError.internalServer('Internal Server Error - contacta con el adminstrador')
    }
  }

  public async loginUser(loginDto: LoginDto) {
    const user = await prisma.user.findFirst({
      where: { email: loginDto.email }
    })
    if ( !user ) throw CustomError.badRequest('Correo o Contraseña no son validos.')

    const isMacth = Bcrypt.compare(loginDto.password, user.password)
    if ( !isMacth ) throw CustomError.badRequest('Correo o Contraseña no son validos.')

    const { password, ...userEntiry } = UserEntity.fromObject(user)

    const { accessToken, refreshToken } = await getToken<{ accessToken: string, refreshToken: string }>( user.id )

    return {
      user: userEntiry,
      accessToken,
      refreshToken
    }
  }
}
