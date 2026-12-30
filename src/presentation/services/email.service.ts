import { Resend } from "resend"

interface SendEmailOptions {
  to: string | string[]
  subject: string
  htmlBody: string
  attachements?: Attachement[]
}

interface Attachement {
  filename: string
  path: string
}

export class EmailService {
  private resend: Resend

  constructor(
    apiKey: string,
    private readonly fromEmail: string,
    private readonly postToProvider: boolean,
  ) {
    this.resend = new Resend(apiKey)
  }

  async sendEmail(options: SendEmailOptions): Promise<boolean> {
    const { to, subject, htmlBody } = options

    try {
      if (!this.postToProvider) return true

      const { data, error } = await this.resend.emails.send({
        from: this.fromEmail,
        to,
        subject,
        html: htmlBody,
      })

      if (error) {
        console.error("Error al enviar correo:", error)
        return false
      }

      console.log("Correo enviado:", data?.id)
      return true
    } catch (err) {
      console.error("Error al enviar correo:", err)
      return false
    }
  }
}

// import nodemailer, { Transporter } from "nodemailer"
//
// interface SendEmailOptions {
//   to: string | string[]
//   subject: string
//   htmlBody: string
//   attachements?: Attachement[]
// }
//
// interface Attachement {
//   filename: string
//   path: string
// }
//
// export class EmailService {
//   private transporter: Transporter
//
//   constructor(
//     mailerService: string,
//     mailerEmail: string,
//     senderEmailPassword: string,
//     private readonly postToProvider: boolean,
//   ) {
//     this.transporter = nodemailer.createTransport({
//       service: mailerService,
//       auth: {
//         user: mailerEmail,
//         pass: senderEmailPassword,
//       },
//     })
//   }
//
//   async sendEmail(options: SendEmailOptions): Promise<boolean> {
//     const { to, subject, htmlBody, attachements = [] } = options
//
//     try {
//       if (!this.postToProvider) return true
//
//       const sentInformation = await this.transporter.sendMail({
//         to: to,
//         subject: subject,
//         html: htmlBody,
//         attachments: attachements,
//       })
//
//       // console.log(sentInformation)
//       return true
//     } catch (err) {
//       console.error(
//         "Error al enviar correo:",
//         err instanceof Error ? err.message : err,
//       )
//
//       return false
//     }
//   }
// }
