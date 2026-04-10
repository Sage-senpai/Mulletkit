export type MulletkitErrorCode =
  | 'API_ERROR'
  | 'VALIDATION_ERROR'
  | 'QUOTE_EXPIRED'
  | 'NO_ROUTES'
  | 'RATE_LIMITED'

export class MulletkitError extends Error {
  public readonly name = 'MulletkitError'

  constructor(
    public readonly code: MulletkitErrorCode,
    message: string,
    public readonly statusCode?: number,
  ) {
    super(message)
  }
}
