import { Router } from "express";
import { VerifyRefreshController } from "./controller";
import { VerifyRefreshService } from "../../services";

export class VerifyAndRefreshRoutes {
  static get routes(): Router {
    const router = Router()
    const verifyRefreshService = new VerifyRefreshService()
    const controller = new VerifyRefreshController(verifyRefreshService)

    router.get('/verify/:token', controller.verifyUser)
    router.post('/resend-verify', controller.resendVerifyUser)
    router.post('/refresh', controller.refreshTokenUser)
    return router
  }
}
