import { Router } from "express";
import { AuthController } from "./controller";
import { AuthService } from "../../services";

export class AuthRoutes {
  static get routes(): Router {
    const router = Router()

    const authService = new AuthService()
    const controller = new AuthController( authService )

    router.post('/register', controller.register)
    router.post('/login', controller.login)
    router.post('/logout', controller.logout)

    return router
  }
}
