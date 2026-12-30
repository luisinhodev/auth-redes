import { User } from "@prisma/client"
import { envs } from "../../config"
import { CustomError } from "../../domain"
import { EmailService } from "../services"
import { template } from "./templates"

export class SendEmail {
  private readonly emailService: EmailService

  constructor() {
    // const emailService = new EmailService(
    //   envs.MAILER_SERVICE,
    //   envs.MAILER_EMAIL,
    //   envs.MAILER_SECRET_KEY,
    //   envs.SEND_EMAIL
    // )
    const emailService = new EmailService(
      envs.RESEND_API_KEY,
      envs.RESEND_FROM_EMAIL,
      envs.SEND_EMAIL,
    )
    this.emailService = emailService
  }

  public verifyUser = async (user: User, token: string) => {
    const html = template.verifyEmail(
      user.name,
      `${envs.WEBSERVICE_URI}/verify-refresh/verify/${token}`,
    )

    const options = {
      to: user.email,
      subject: "Verificar corréo electrónico",
      htmlBody: html,
    }

    const isSent = await this.emailService.sendEmail(options)
    if (!isSent) throw CustomError.internalServer("Error sending email")

    return true
  }

  public otpCode = async (user: User, otp: string) => {
    const html = template.codigoOTP(user.name, otp)

    const options = {
      to: user.email,
      subject: "Restablecer contraseña - código OTP",
      htmlBody: html,
    }

    const isSent = await this.emailService.sendEmail(options)
    if (!isSent) throw CustomError.internalServer("Error sending email")

    return true
  }
}
