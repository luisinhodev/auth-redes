import { envs } from "./config"
import { AppRouter } from "./presentation/routes"
import { Server } from "./presentation/server"

const main = async () => {

  const server = new Server({
    port: envs.PORT ?? 4000,
    routes: AppRouter.routes,
  })

  server.start()
}

(() => {
  main()
})()
