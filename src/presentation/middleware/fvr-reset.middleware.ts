import { NextFunction, Request, Response } from "express";

export class FvrResetMiddleware {

  static verifyRoute = async (req: Request, res: Response, next: NextFunction) => {
    const fvr = req.cookies.fvr

    if ( !fvr ) return res.redirect('/forgot')
    if ( fvr === 'otp' && fvr !== 'reset' ) return res.redirect('/otp-code')
    if ( fvr === 'reset' && fvr !== 'otp' ) next()

  }
}
