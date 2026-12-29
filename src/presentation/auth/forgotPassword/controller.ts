import { Request, Response } from "express";
import { ForgotPasswordService } from "../../services";
import { ForgotDto, HandleError, OtpDto, ResetPasswordDto } from "../../../domain";

export class ForgotPasswordController {
  constructor(
    private readonly forgotPasswordService: ForgotPasswordService
  ) {}

  public forgot = (req: Request, res: Response) => {
    const [ error, forgotDto ] = ForgotDto.create(req.body)
    if ( error ) {
      req.session.error = error
      return res.redirect('/forgot')
    }

    this.forgotPasswordService.sendMailOtp(forgotDto!)
      .then(resp => res
        .cookie('fvr', 'otp', { httpOnly: true })
        .cookie('user', resp.user.id, { httpOnly: true })
        .redirect('/otp-code'))
      .catch(error => HandleError.error(error, req, res, 'forgot'))
  }

  public verify = (req: Request, res: Response) => {
    const { one, two, three, four, five, six } = req.body
    const otp = `${one}${two}${three}${four}${five}${six}`

    const [ error, otpDto ] = OtpDto.create({otp})
    if (error) {
      req.session.error = error
      return res.redirect('/otp-code')
    }

    this.forgotPasswordService.verifyOtp(otpDto!)
      .then(resp => res
        .cookie('fvr', 'reset', { httpOnly: true })
        .redirect('/reset-password')
      )
      .catch(error => HandleError.error(error, req, res, 'otp-code'))
  }

  public resend = (req: Request, res: Response) => {
    const id = +req.cookies.user

    this.forgotPasswordService.resendOtp(id)
      .then(resp => res.json(resp))
      .catch(error => HandleError.error(error, req, res, 'otp-code'))
  }

  public reset = (req: Request, res: Response) => {
    const id = +req.cookies.user

    const [ error, resetPasswordDto ] = ResetPasswordDto.create(req.body)
    if (error) {
      req.session.error = error
      return res.redirect('/reset-password')
    }

    this.forgotPasswordService.resetPassword(resetPasswordDto!, id)
      .then(resp => res
        .clearCookie('user')
        .redirect('/reset-success?success=' + encodeURIComponent(resp.msg))
      )
      .catch(error => HandleError.error(error, req, res, 'reset-password'))
  }
}
