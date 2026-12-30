import { get } from "env-var"

export const envs = {
  PORT: get("PORT").required().asPortNumber(),

  // MONGO_URL: get('MONGO_URL').required().asString(),
  // DB_NAME: get('DB_NAME').required().asString(),
  JWT_SEED: get("JWT_SEED").required().asString(),
  //
  GOOGLE_CLIENT_ID: get("GOOGLE_CLIENT_ID").required().asString(),
  GOOGLE_SECRET_ID: get("GOOGLE_SECRET_ID").required().asString(),

  //
  FACEBOOK_APP_ID: get("FACEBOOK_APP_ID").required().asString(),
  FACEBOOK_APP_SECRET: get("FACEBOOK_APP_SECRET").required().asString(),
  // FACEBOOK_REDIRECT_UIR: get('FACEBOOK_REDIRECT_UIR').required().asString(),
  //
  GITHUB_CLIENT_ID: get("GITHUB_CLIENT_ID").required().asString(),
  GITHUB_SECRET_ID: get("GITHUB_SECRET_ID").required().asString(),
  //
  DISCORD_CLIENT_ID: get("DISCORD_CLIENT_ID").required().asString(),
  DISCORD_SECRET_ID: get("DISCORD_SECRET_ID").required().asString(),

  SEND_EMAIL: get("SEND_EMAIL").default("false").asBool(),
  MAILER_SERVICE: get("MAILER_SERVICE").required().asString(),
  MAILER_EMAIL: get("MAILER_EMAIL").required().asString(),
  MAILER_SECRET_KEY: get("MAILER_SECRET_KEY").required().asString(),

  RESEND_API_KEY: get("RESEND_API_KEY").required().asString(),
  RESEND_FROM_EMAIL: get("RESEND_FROM_EMAIL").required().asString(),

  REDIRECT_URI: get("REDIRECT_URI").required().asString(),
  WEBSERVICE_URI: get("WEBSERVICE_URI").required().asString(),
}
