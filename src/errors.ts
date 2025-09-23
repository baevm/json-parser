export class InvalidJsonException extends Error {
  constructor(literal: unknown) {
    super(`Unexpected token '${literal}', ${literal} is not valid JSON`)
  }
}
