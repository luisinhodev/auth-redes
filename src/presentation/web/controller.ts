import { Request, Response } from "express"

export class WebController {
  private errors = (req: Request) => {
    const err = req.session.error
    delete req.session.error
    return err
  }

  public home = (req: Request, res: Response) => {
    // console.log(req.body.user)
    // console.log(req.session.passport)
    res
      .clearCookie("user")
      .clearCookie("fvr")
      .render("../views/home/home", { user: res.locals.user })
  }
  public login = (req: Request, res: Response) => {
    res
      .clearCookie("user")
      .clearCookie("fvr")
      .render("../views/auth/login", { error: this.errors(req) })
  }
  public register = (req: Request, res: Response) => {
    res.render("../views/auth/register", { error: this.errors(req) })
  }
  public forgot = (req: Request, res: Response) => {
    res.render("../views/auth/forgot", { error: this.errors(req) })
  }
  public otp = (req: Request, res: Response) => {
    res.render("../views/auth/otp-verification", { error: this.errors(req) })
  }
  public reset = (req: Request, res: Response) => {
    res.render("../views/auth/reset-password", { error: this.errors(req) })
  }
  public verify = (req: Request, res: Response) => {
    res.render("../views/auth/verify", {
      resendEmail: req.cookies.email,
      error: req.session.error,
    })
  }
  public verifySuccess = (req: Request, res: Response) => {
    res.render("../views/auth/verify-success", {})
  }
  public resetSuccess = (req: Request, res: Response) => {
    res.render("../views/auth/reset-success", {})
  }
  public error = (req: Request, res: Response) => {
    res.status(404).render("../views/404", {})
  }
}
