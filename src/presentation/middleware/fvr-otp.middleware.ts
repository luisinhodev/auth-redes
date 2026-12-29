import { NextFunction, Request, Response } from "express";

export class FvrOtpMiddleware {

  static verifyRoute = async (req: Request, res: Response, next: NextFunction) => {
    const fvr = req.cookies.fvr
    console.log('fvr ', fvr )

    if ( !fvr ) return res.redirect('/forgot')
    if ( fvr === 'reset' && fvr !== 'otp' ) return res.redirect('/reset-password')
    if ( fvr === 'otp' && fvr !== 'reset' ) next()

  }
}
