import { Request, Response } from "express";
import { CustomError } from "./custom.error";

export class HandleError {
  public static error( err: unknown, req: Request, res: Response, page?: String ) {
    if ( err instanceof CustomError ) {
      if (!page) {
        return res.status(err.statusCode).json({error: err.message})
      } else {
        req.session.error = err.message
        return res.redirect(`/${ page }`)
      }
    }

    console.log(`${ err }`)
    return res.status(500).json({ error: 'Internal server error' })
  }
}
