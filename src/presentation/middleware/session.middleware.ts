import { NextFunction, Request, Response } from "express"

export class SessionMiddleware {
  static verifyToken = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const token = req.cookies.accessToken
    // if ( !token ) return res.status(401).json({ error: 'Token no privided' })
    if (token) return res.redirect("/home")

    next()
  }
}
