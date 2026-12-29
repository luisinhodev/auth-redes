import { Router } from "express"
import { WebController } from "./controller"
import {
  FvrOtpMiddleware,
  FvrResetMiddleware,
  RoutesMiddleware,
  SessionMiddleware,
} from "../middleware"

export class WebRoutes {
  static get routes(): Router {
    const router = Router()
    const controller = new WebController()

    router.get("/", [RoutesMiddleware.validateJWT], controller.home)
    router.get("/home", [RoutesMiddleware.validateJWT], controller.home)
    router.get("/login", SessionMiddleware.verifyToken, controller.login)
    router.get("/register", SessionMiddleware.verifyToken, controller.register)
    router.get("/forgot", SessionMiddleware.verifyToken, controller.forgot)
    router.get(
      "/otp-code",
      [
        // FvrOtpMiddleware.verifyRoute,
        // SessionMiddleware.verifyToken,
      ],
      controller.otp,
    )
    router.get(
      "/reset-password",
      [
        // FvrResetMiddleware.verifyRoute,
        SessionMiddleware.verifyToken,
      ],
      controller.reset,
    )
    router.get("/verify", controller.verify)
    router.get("/verify-success", controller.verifySuccess)
    router.get("/reset-success", controller.resetSuccess)
    // router.all('*', controller.error)

    return router
  }
}
