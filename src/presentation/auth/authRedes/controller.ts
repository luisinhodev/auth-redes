import { Request, Response } from "express";
import { AuthRedesService } from "../../services";
import { HandleError } from "../../../domain";
import { cookieOption, script } from "../../utils";
import { Profile as ProfileGoogle } from 'passport-google-oauth20'
import { Profile as ProfileFacebook } from 'passport-facebook'
import { Profile as ProfileGithub } from 'passport-github2'
import { Profile as ProfileDiscord }  from 'passport-discord'

export class AuthRedesController {
  constructor(
    private readonly authRedesServe: AuthRedesService
  ) { }

  public google = (req: Request, res: Response) => {
    const userGoogle = req.session.passport?.user as ProfileGoogle

    this.authRedesServe.signIn(userGoogle)
      .then(({ accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .send(script.loading)
      )
      .catch(error => HandleError.error(error, req, res))
  }

  public facebookCallback = (req: Request, res: Response) => {
    const user = req.session.passport?.user as ProfileFacebook

    this.authRedesServe.signInFacebook(user)
      .then(({ accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .send(script.loading)
      )
      .catch(error => HandleError.error(error, req, res))
  }

  public github = (req: Request, res: Response) => {
    const user = req.session.passport?.user as ProfileGithub

    this.authRedesServe.signInGithub(user)
      .then(({ accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .send(script.loading)
      )
      .catch(error => HandleError.error(error, req, res))
  }

  public discord = (req: Request, res: Response) => {
    const user = req.session.passport?.user as ProfileDiscord

    this.authRedesServe.signInDiscord(user)
      .then(({ accessToken, refreshToken }) => res
        .cookie('accessToken', accessToken, cookieOption.accessToken)
        .cookie('refreshToken', refreshToken, cookieOption.refreshToken)
        .send(script.loading)
      )
      .catch(error => HandleError.error(error, req, res))
  }
}
