import { Request, Response } from "express";
import { VerifyRefreshService } from "../../services";
import { HandleError } from "../../../domain";
import { cookieOption } from "../../utils";

export class VerifyRefreshController {
  constructor(
    private readonly verifyRefreshService: VerifyRefreshService
  ) {}

  public verifyUser = (req: Request, res: Response) => {
    const { token } = req.params

    this.verifyRefreshService.verify(token)
      .then(resp =>  {
        res.clearCookie('email').redirect('/verify-success?success=' + encodeURI(resp.msg))
      })
      .catch(error => HandleError.error(error, req, res, 'verify'))
  }

  public resendVerifyUser = (req: Request, res: Response) => {
    this.verifyRefreshService.resendVerify(req.cookies.email)
      .then(resp => res.json(resp))
      .catch(error => HandleError.error(error, req, res))
  }

  public refreshTokenUser = (req: Request, res: Response) => {
    const token = req.cookies.refreshToken

    this.verifyRefreshService.refreshToken(token)
      .then(resp => res
        .cookie('accessToken', resp.accessToken, cookieOption.accessToken)
        .json({user: resp.user, tokenRefreshed: 'Successfully.'})
      )
      .catch(error => HandleError.error(error, req, res))
  }
}
