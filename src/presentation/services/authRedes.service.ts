import { prisma } from "../../data"
import { CustomError, UserEntity } from "../../domain"
import { Profile }  from 'passport-google-oauth20'
import { Profile as ProfileFacebook }  from 'passport-facebook'
import { Profile as ProfileGithub }  from 'passport-github2'
import { Profile as ProfileDiscord }  from 'passport-discord'
import { getToken } from "../utils"

export class AuthRedesService {
  constructor() {}

  public signIn = async (userGoogle: Profile) => {
    // console.log(userGoogle._json)
    try {
      const { name, email } = userGoogle._json as { name: string, email: string }

      const user = await prisma.user.upsert({
        create: {name, email, password: ':(', verify: true},
        update: {verify: true},
        where: { email }
      })

      const { accessToken, refreshToken } = await getToken<{accessToken: string, refreshToken: string}>(user.id)

      const { password, ...userEntity } = UserEntity.fromObject(user)

      return {
        userEntity,
        accessToken,
        refreshToken
      }
    } catch (err) {
      // console.log(err)
      throw CustomError.internalServer('Internal Server Error')
    }
  }
  public signInFacebook = async (userFa: ProfileFacebook) => {
    try {
      const { name, email } = userFa._json

      const user = await prisma.user.upsert({
        create: {name, email, password: ':(', verify: true},
        update: {verify: true},
        where: { email }
      })

      const { accessToken, refreshToken } = await getToken<{accessToken: string, refreshToken: string}>(user.id)

      const { password, ...userEntity } = UserEntity.fromObject(user)

      return {
        userEntity,
        accessToken,
        refreshToken
      }

    } catch (error) {
      console.log(error)
      throw CustomError.internalServer('Internal Server Error')
    }
  }

  public signInGithub = async (userGit: ProfileGithub) => {

    try {
      const { username, emails } = userGit as { username: string, emails: { value: string }[]}

      const user = await prisma.user.upsert({
        create: {name: username, email: emails[0].value, password: ':(', verify: true},
        update: {verify: true},
        where: { email: emails[0].value }
      })

      const { accessToken, refreshToken } = await getToken<{accessToken: string, refreshToken: string}>(user.id)

      const { password, ...userEntity } = UserEntity.fromObject(user)

      return {
        userEntity,
        accessToken,
        refreshToken
      }
    } catch (err) {
      throw CustomError.internalServer('Internal Server Error')
    }
  }

  public signInDiscord = async (userDiscord: ProfileDiscord) => {

    try {
      const { username, email } = userDiscord as {username: string, email: string}

      const user = await prisma.user.upsert({
        create: {name: username, email, password: ':(', verify: true},
        update: {verify: true},
        where: { email }
      })

      const { accessToken, refreshToken } = await getToken<{accessToken: string, refreshToken: string}>(user.id)

      const { password, ...userEntity } = UserEntity.fromObject(user)

      return {
        userEntity,
        accessToken,
        refreshToken
      }
    } catch (err) {
      throw CustomError.internalServer('Internal Server Error')
    }
  }
}
