import { Kind, Token } from './token'

export class Lexer {
  private input: string
  private position: number
  private readPosition: number
  private char: string

  private readonly ASCII_NULL = '\0'

  constructor(input: string) {
    this.input = input
    this.position = 0
    this.readPosition = 0
    this.char = this.ASCII_NULL

    this.readChar()
  }

  private readChar() {
    if (this.readPosition >= this.input.length) {
      this.char = this.ASCII_NULL
    } else {
      this.char = this.input[this.readPosition]
    }

    this.position = this.readPosition
    this.readPosition += 1
  }

  public nextToken(): Token {
    let token = new Token(Kind.Eof, 'EOF')

    this.skipWhitespaces()

    switch (this.char) {
      case '{':
        token = new Token(Kind.BeginObject, this.char)
        break
      case '}':
        token = new Token(Kind.EndObject, this.char)
        break
      case '[':
        token = new Token(Kind.BeginArray, this.char)
        break
      case ']':
        token = new Token(Kind.EndArray, this.char)
        break
      case ':':
        token = new Token(Kind.NameSeparator, this.char)
        break
      case ',':
        token = new Token(Kind.ValueSeparator, this.char)
        break
      case '"': {
        const parsedString = this.readString()

        if (parsedString === null) {
          token = new Token(Kind.Illegal, 'Illegal')
        } else {
          token = new Token(Kind.String, parsedString)
        }

        break
      }
      case this.ASCII_NULL:
        token = new Token(Kind.Eof, 'EOF')
        break
      default:
        if (this.isTrue()) {
          return new Token(Kind.True, true)
        } else if (this.isFalse()) {
          return new Token(Kind.False, false)
        } else if (this.isNull()) {
          return new Token(Kind.Null, null)
        } else if (this.isNumber()) {
          const parsedNumber = this.readNumber()

          if (parsedNumber === null) {
            token = new Token(Kind.Illegal, 'Illegal')
          } else {
            return new Token(Kind.Number, parsedNumber)
          }
        } else {
          token = new Token(Kind.Illegal, 'Illegal')
        }
    }

    this.readChar()

    return token
  }

  private skipWhitespaces() {
    while (this.char === ' ' || this.char === '\n' || this.char === '\t' || this.char === '\r') {
      this.readChar()
    }
  }

  private readString(): string | null {
    // skip " opening symbol
    this.readChar()

    let stringValue = ''

    while (this.char !== '"') {
      stringValue += this.char
      this.readChar()

      if (this.char === this.ASCII_NULL) {
        return null
      }
    }

    // skip " closing symbol
    // this.readChar()

    return stringValue
  }

  private isNumeric(num: string) {
    return !isNaN(Number(num))
  }

  private isNumber() {
    if (this.char === '-' || this.isNumeric(this.char)) {
      return true
    }

    return false
  }

  readNumber(): number | null {
    let numberString = ''

    while (this.char !== ',' && this.char !== '}' && this.char !== ']' && this.char !== this.ASCII_NULL) {
      numberString += this.char

      this.readChar()
    }

    const numberAsNumber = Number(numberString)

    if (Number.isNaN(numberAsNumber)) {
      return null
    }

    return numberAsNumber
  }

  private isTrue() {
    return this.checkIsValue('true')
  }

  private isFalse() {
    return this.checkIsValue('false')
  }

  private isNull() {
    return this.checkIsValue('null')
  }

  // Checks is value is expected json value
  // if its true - skips next characters of value length
  // else just returns false
  private checkIsValue(value: string) {
    const VALUE_LENGTH = value.length

    if (
      this.position + VALUE_LENGTH <= this.input.length &&
      this.input.slice(this.position, this.position + VALUE_LENGTH) === value
    ) {
      for (let i = 0; i < VALUE_LENGTH; i++) {
        this.readChar()
      }

      return true
    }

    return false
  }
}
