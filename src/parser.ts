import { Lexer } from './lexer'
import { Kind, Token } from './token'

class InvalidJsonException extends Error {
  constructor(literal: unknown) {
    super(`Unexpected token '${literal}', ${literal} is not valid JSON`)
  }
}

export class Parser {
  private readonly lexer: Lexer
  private currToken: Token
  private peekToken: Token
  private parseErrors: string[]

  constructor(lexer: Lexer) {
    this.lexer = lexer
    this.currToken = Token.empty()
    this.peekToken = Token.empty()

    // set current token and next token to their values
    this.nextToken()
    this.nextToken()

    this.parseErrors = []
  }

  private nextToken() {
    this.currToken = this.peekToken
    this.peekToken = this.lexer.nextToken()
  }

  public parse(): unknown {
    const jsonObject: Record<PropertyKey, unknown> = {}

    while (true) {
      if (this.currToken.kind === Kind.Eof) {
        break
      }

      switch (this.currToken.kind) {
        case Kind.BeginObject:
          return this.parseObject()
        case Kind.BeginArray:
          return this.parseArray()
        case Kind.True:
        case Kind.False:
        case Kind.Null:
        case Kind.String:
        case Kind.Number: {
          const literal = this.currToken.literal
          this.nextToken()
          return literal
        }

        default:
          throw new InvalidJsonException(this.currToken.literal)
      }
    }

    return jsonObject
  }

  private parseObject(): Record<PropertyKey, unknown> {
    const jsonObject: Record<PropertyKey, unknown> = {}

    // empty object
    if (this.isPeekToken(Kind.EndObject)) {
      this.nextToken()
      this.nextToken()

      return jsonObject
    }

    while (!this.isCurrToken(Kind.EndObject)) {
      if (!this.isPeekToken(Kind.String)) {
        throw new InvalidJsonException(this.peekToken.literal)
      }

      // move to key
      this.nextToken()

      const key = this.currToken.literal as string

      if (!this.isPeekToken(Kind.NameSeparator)) {
        throw new InvalidJsonException(this.peekToken.literal)
      }

      // Skip :
      this.nextToken()
      this.nextToken()

      const value = this.parse()
      jsonObject[key] = value
    }

    this.nextToken()

    return jsonObject
  }

  private parseArray(): unknown[] {
    // skip [
    this.nextToken()

    const arrayValue: unknown[] = []

    if (this.isCurrToken(Kind.EndArray)) {
      this.nextToken()
      return arrayValue
    }

    while (true) {
      arrayValue.push(this.parse())

      if (this.isCurrToken(Kind.ValueSeparator)) {
        // skip ,
        this.nextToken()
      } else if (this.isCurrToken(Kind.EndArray)) {
        break
      } else {
        throw new InvalidJsonException(this.currToken.literal)
      }
    }

    // skip ]
    this.nextToken()

    return arrayValue
  }

  private isCurrToken(kind: Kind) {
    return this.currToken.kind === kind
  }

  private isPeekToken(kind: Kind) {
    return this.peekToken.kind === kind
  }
}
