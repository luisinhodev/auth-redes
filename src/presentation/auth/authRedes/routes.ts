import { Router } from "express";
import { AuthRedesController } from "./controller";
import { AuthRedesService } from "../../services";
import passport from "passport";
import { PassportSession } from "./passport";

export class AuthRedesRoutes {
  static get routes(): Router {
    const router = Router()
    const authRedesService = new AuthRedesService()
    const controller = new AuthRedesController(authRedesService)

    PassportSession.auth()

    router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }))
    router.get('/google/callback', passport.authenticate('google', {
      failureRedirect: '/login',
    }), controller.google)

    router.get('/facebook', passport.authenticate('facebook'))
    router.get('/facebook/callback', passport.authenticate('facebook', {
      failureRedirect: '/login'
    }), controller.facebookCallback)

    router.get('/github', passport.authenticate('github', { scope: [ 'user:email' ] }))
    router.get('/github/callback', passport.authenticate('github', {
      failureRedirect: '/login'
    }), controller.github)

    router.get('/discord', passport.authenticate('discord'))
    router.get('/discord/callback', passport.authenticate('discord', {
      failureRedirect: '/login'
    }), controller.discord)

    return router
  }
}
