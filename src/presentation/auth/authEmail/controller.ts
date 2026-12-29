import { Request, Response } from "express";
import { HandleError, LoginDto, RegisterDto } from "../../../domain";
import { AuthService } from "../../services";
import { cookieOption } from "../../utils";

export class AuthController {

  constructor(
    public readonly authService: AuthService
  ) { }

  public register = (req: Request, res: Response) => {
    const [ error, registerDto ] = RegisterDto.create(req.body)
    if ( error ) {
      req.session.error = error
      return res.redirect('/register')
    }

    this.authService.registerUser(registerDto!)
      .then(({ user, accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .redirect('/')
      )
      .catch(error => HandleError.error(error, req, res, 'register'))
  }

  public login = (req: Request, res: Response) => {
    const [ error, loginDto ] = LoginDto.create(req.body)
    if ( error ) {
      req.session.error = error
      return res.redirect('/login')
    }

    this.authService.loginUser(loginDto!)
      .then(({ user, accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .redirect('/')
      )
      .catch(error => HandleError.error(error, req, res, 'login'))
  }

  public logout = (req: Request, res: Response) => {
    req.logOut((err) => {console.log('log out error: ',err)})
    res
      .clearCookie('accessToken')
      .clearCookie('refreshToken')
      .end()
  }
}
