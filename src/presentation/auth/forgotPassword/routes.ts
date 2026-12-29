import { Router } from "express";
import { ForgotPasswordController } from "./controller";
import { ForgotPasswordService } from "../../services";

export class ForgotPasswordRoutes {
  static get routes(): Router {
    const router = Router()
    const forgotPasswordService = new ForgotPasswordService()
    const controller = new ForgotPasswordController(forgotPasswordService)

    router.post('/forgot', controller.forgot)
    router.post('/verify', controller.verify)
    router.post('/resend', controller.resend)
    router.post('/reset', controller.reset)
    return router
  }
}
