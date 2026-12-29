import { CookieOptions } from "express"

interface Options {
  accessToken: CookieOptions
  refreshToken: CookieOptions
}

export const cookieOption: Options = {
  accessToken: {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
    // maxAge: 2000 * 60 * 60
  },
  refreshToken: {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production',
  }
}
