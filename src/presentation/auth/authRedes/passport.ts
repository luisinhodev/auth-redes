import passport from "passport";
import google  from 'passport-google-oauth20'
import facebook from 'passport-facebook'
import discord from 'passport-discord'
import github, { Profile } from 'passport-github2'
import { envs } from "../../../config";

export class PassportSession {
  static auth() {
    const GoogleStrategy = google.Strategy
    const FacebookStrategy = facebook.Strategy
    const GitHubStrategy = github.Strategy
    const DiscordStrategy = discord.Strategy

    passport.use(new GoogleStrategy({
      clientID: envs.GOOGLE_CLIENT_ID,
      clientSecret: envs.GOOGLE_SECRET_ID,
      callbackURL: `${ envs.REDIRECT_URI }/google/callback`
    }, (accessToken, refreshToken, profile, cb) => {
      return cb(null, profile)
    }))

    passport.use(new FacebookStrategy({
      clientID: envs.FACEBOOK_APP_ID,
      clientSecret: envs.FACEBOOK_APP_SECRET,
      callbackURL: `${ envs.REDIRECT_URI }/facebook/callback`,
      scope: 'email',
      profileFields: ['displayName', 'email']
    }, (accessToken, refreshToken, profile, cb) => {
      // console.log('profile facebook', accessToken)
      return cb(null, profile)
    }))

    passport.use(new GitHubStrategy({
        clientID: envs.GITHUB_CLIENT_ID,
        clientSecret: envs.GITHUB_SECRET_ID,
        callbackURL: `${ envs.REDIRECT_URI }/github/callback`,
        scope: ['user:email'] //['read:user', 'user:email']
      },
      (accessToken: string, refreshToken: string, profile: Profile, done: any) => {
        return done(null, profile);
      }
    ));

    passport.use(new DiscordStrategy({
        clientID: envs.DISCORD_CLIENT_ID,
        clientSecret: envs.DISCORD_SECRET_ID,
        callbackURL: `${ envs.REDIRECT_URI }/discord/callback`,
        scope: ['identify', 'email'] //['read:user', 'user:email']
      },
      (accessToken: string, refreshToken: string, profile: discord.Profile, done: any) => {
        return done(null, profile);
      }
    ));

    passport.serializeUser((user: Express.User, done) => done(null, user))
    passport.deserializeUser((user: Express.User, done) => done(null, user))
  }
}
