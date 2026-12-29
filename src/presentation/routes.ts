import { Router } from "express"
import { WebRoutes } from "./web/routes"
import { AuthRoutes } from "./auth/authEmail/routes"
import { AuthRedesRoutes } from "./auth/authRedes/routes"
import { VerifyAndRefreshRoutes } from "./auth/verifyAndRefresh/routes"
import { ForgotPasswordRoutes } from "./auth/forgotPassword/routes"

export class AppRouter {
  static get routes(): Router {
    const router = Router()

    router.use("", WebRoutes.routes)
    router.use("/api", AuthRoutes.routes)
    router.use("/auth-redes", AuthRedesRoutes.routes)
    router.use("/verify-refresh", VerifyAndRefreshRoutes.routes)
    router.use("/forgot-password", ForgotPasswordRoutes.routes)

    return router
  }
}
