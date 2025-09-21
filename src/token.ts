export enum Kind {
  Illegal,
  Eof,

  // Structural characters
  /** { */
  BeginObject,

  /** } */
  EndObject,

  /** [ */
  BeginArray,

  /** ] */
  EndArray,

  /** : */
  NameSeparator,

  /** , */
  ValueSeparator,

  // Values
  Number,
  String,
  True,
  False,
  Null,
}

export class Token {
  public kind: Kind
  public literal: unknown

  constructor(kind: Kind.True, literal: true)
  constructor(kind: Kind.False, literal: false)
  constructor(kind: Kind.Null, literal: null)
  constructor(kind: Kind.String, literal: string)
  constructor(kind: Kind.Number, literal: number)
  constructor(
    kind:
      | Kind.Illegal
      | Kind.Eof
      | Kind.BeginObject
      | Kind.EndObject
      | Kind.BeginArray
      | Kind.EndArray
      | Kind.NameSeparator
      | Kind.ValueSeparator,
    literal: string,
  )
  constructor(kind: Kind, literal: unknown) {
    this.kind = kind
    this.literal = literal
  }

  public toString() {
    return `kind: ${this.kind} literal: ${this.literal}`
  }

  static empty() {
    return new Token(Kind.Eof, '')
  }

  static isLiteral(kind: Kind) {
    switch (kind) {
      case Kind.True:
      case Kind.False:
      case Kind.Null:
        return true
      default:
        return false
    }
  }

  static isPlainValue(kind: Kind) {
    return this.isLiteral(kind) || kind === Kind.String || kind === Kind.Number
  }
}
