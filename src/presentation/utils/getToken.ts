import { JwtAdapter } from "../../config"
import { CustomError } from "../../domain"

export const getToken = async <T>( id: number ): Promise<T> => {
  const accessToken = await JwtAdapter.generateToken({ id })
  if (!accessToken) throw CustomError.internalServer('Error while creating JWT-access')

  const refreshToken = await JwtAdapter.generateToken({ id }, '1d')
  if (!refreshToken) throw CustomError.internalServer('Error while creating JWT-refresh')

  return {
    accessToken,
    refreshToken
  } as T
}
