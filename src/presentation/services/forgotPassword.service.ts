import { Bcrypt, Otp } from "../../config"
import { prisma } from "../../data"
import { CustomError, ForgotDto, OtpDto, ResetPasswordDto } from "../../domain"
import { SendEmail } from "../utils"

export class ForgotPasswordService {
  constructor() {
  }

  private otp = async (id: number) => {
    let otp = await prisma.otp.findUnique({
      where: { userId: id }
    })
    // si no hay otp crea
    if (!otp) {
      const data = {
        otp: Otp.generate(),
        otpExpiration: new Date(Date.now() + 10 * 60 * 1000),
        userId: id
      }

      otp = await prisma.otp.create({ data })
    }

    // si no hay otp || otpExpiration y la fecha es mayor que la fecha de expiracion
    if (!otp.otp || !otp.otpExpiration || new Date() > new Date(otp.otpExpiration)) {
      otp = await prisma.otp.update({
        where: { id: otp.id },
        data: {
          otp: Otp.generate(),
          otpExpiration: new Date(Date.now() + 10 * 60 * 1000)
        }
      })
    }
    return otp
  }

  public sendMailOtp = async ({ email }: ForgotDto) => {
    const user = await prisma.user.findUnique({
      where: { email }
    })
    if (!user) throw CustomError.badRequest('Usuario con ese correo no existe.')

    try {
      const otp = await this.otp(user.id)

      const sendEmail = new SendEmail()
      await sendEmail.otpCode(user, otp.otp)

      return {
        user,
        msg: 'Códio OTP se envio correctamete'
      }
    } catch (err) {
      throw CustomError.internalServer('Internal Server Error')
    }
  }

  public verifyOtp = async ({ otp }: OtpDto) => {
    const otpCode = await prisma.otp.findFirst({ where: { otp } })
    if (!otpCode) throw CustomError.badRequest('Código OTP invalido')

    const user = await prisma.user.findUnique({ where: { id: otpCode.userId } })
    if (!user) throw CustomError.badRequest('Código OTP invalido')

    const OTPExpired = new Date() > new Date(otpCode.otpExpiration)
    if (OTPExpired) throw CustomError.badRequest('El código OTP a expirado')

    return {
      userId: otpCode.userId,
      msg: 'Código OTP validado con éxito.'
    }
  }

  public resendOtp = async (id: number) => {
    const user = await prisma.user.findUnique({ where: { id } })
    if (!user) throw CustomError.badRequest('Error al reenviar')

    try {

      const otp = await this.otp(id)

      const sendEmail = new SendEmail()
      await sendEmail.otpCode(user, otp.otp)

      return {
        user,
        msg: 'Código OTP fue enviado correctamente'
      }
    } catch (err) {

    }
  }

  public resetPassword = async (resetPasswordDto: ResetPasswordDto, id: number) => {
    const user = await prisma.user.findUnique({ where: { id } })
    if (!user) throw CustomError.badRequest('Contraseña de restablecimiento no válida')

    const otp = await prisma.otp.findUnique({ where: { userId: user.id } })
    if (!otp) throw CustomError.badRequest('Contraseña de restablecimiento no válida')

    const OTPExpired = new Date() > new Date(otp.otpExpiration)
    if (OTPExpired) throw CustomError.badRequest('El código OTP a expirado')

    const { password, confirmPassword } = resetPasswordDto
    if (password.localeCompare(confirmPassword) !== 0) throw CustomError.badRequest('Las contraseñas no son iguales')

    try {
      await prisma.user.update({
        where: { id: user.id },
        data: {
          password: Bcrypt.hash(password)
        }
      })

      await prisma.otp.update({
        where: { id: otp.id },
        data: {
          otp: '',
          otpExpiration: new Date(0)
        }
      })

      return {
        msg: 'Tu contraseña fue cambiado correctamente.'
      }
    } catch (err) {
      throw CustomError.internalServer('Internal Server Error')
    }
  }
}
