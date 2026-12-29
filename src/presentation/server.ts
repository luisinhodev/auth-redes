import express, { Router } from 'express'
import path from 'node:path'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import passport from 'passport'
import session from 'express-session'

interface Options {
  port: number,
  routes: Router,
  publicPath?: string
}

declare module "express-session" {
  interface SessionData {
    error: string,
    passport: {
      user: object,
    }
  }
}

export class Server {

  public readonly app = express()
  private serverListener?: any

  private readonly port: number
  private readonly routes: Router
  private readonly publicPath: string

  constructor(options: Options) {
    const { port, routes, publicPath = 'public' } = options
    this.port = port
    this.routes = routes
    this.publicPath = publicPath
  }

  async start() {
    //INFO: middlewares
    this.app.use( cors({ credentials: true, origin: true }) )
    this.app.use( express.json() )
    this.app.use( express.urlencoded({ extended: true }) )
    this.app.use( cookieParser() )
    this.app.use(session({secret: 'secret', resave: false, saveUninitialized: false}))
    this.app.use( passport.initialize() )
    this.app.use( passport.session() )


    //INFO: template
    this.app.set('view engine', 'pug')
    this.app.set('views', path.join(__dirname, 'views'))

    //INFO: public folder
    this.app.use( express.static( this.publicPath ) )

    //INFO: routes
    this.app.use( this.routes )

    //INFO: port
    this.app.listen( this.port, () => {
      console.log(`Server running on port ${ this.port }`)
    })
  }

  public close() {
    this.serverListener?.close()
  }
}
