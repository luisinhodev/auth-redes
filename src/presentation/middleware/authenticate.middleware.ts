import { NextFunction, Request, Response } from "express"
import { JwtAdapter } from "../../config"
import { UserEntity } from "../../domain/entities/user.entity"
import { prisma } from "../../data"

export class RoutesMiddleware {
  static validateJWT = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    const token = req.cookies.accessToken
    if (!token) return res.redirect("/login")

    try {
      const payload = await JwtAdapter.validateToken<{ id: number }>(token)
      if (!payload)
        return res
          .clearCookie("accessToken")
          .clearCookie("refreshToken")
          .redirect("/login")

      const user = await prisma.user.findUnique({
        where: { id: payload.id },
      })
      if (!user) return res.redirect("/login")

      if (!user.verify) {
        req.session.error = "Cuenta no verificada."
        return res
          .cookie("email", user.email, { httpOnly: true })
          .redirect("/verify")
      }

      // req.body.user = UserEntity.fromObject(user)
      res.locals.user = UserEntity.fromObject(user)

      next()
    } catch (err) {
      console.log(err)
      res.status(500).json({ error: "Internal server error" })
    }
  }
}
