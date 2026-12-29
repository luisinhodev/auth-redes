export class CustomError extends Error {

  constructor(
    public readonly statusCode: number,
    public readonly message: string
  ) {
    super(message)
  }

  public static badRequest(message: string) {
    return new CustomError(400, message)
  }

  public static anauthorized(message: string) {
    return new CustomError(401, message)
  }
  public static forbiden(message: string) {
    return new CustomError(403, message)
  }
  public static noFound(message: string) {
    return new CustomError(404, message)
  }
  public static internalServer(message: string) {
    return new CustomError(500, message)
  }
}



