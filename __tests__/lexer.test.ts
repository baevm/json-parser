import { Lexer } from '../src/lexer'
import { Kind } from '../src/token'

describe('Lexer', () => {
  it('test basic token kinds', () => {
    const input = `
    {}
    []
    :
    ,
    "value"
    true
    false
    null
    100500
    `

    const tests: [unknown, Kind][] = [
      ['{', Kind.BeginObject],
      ['}', Kind.EndObject],
      ['[', Kind.BeginArray],
      [']', Kind.EndArray],
      [':', Kind.NameSeparator],
      [',', Kind.ValueSeparator],
      ['value', Kind.String],
      [true, Kind.True],
      [false, Kind.False],
      [null, Kind.Null],
      [100500, Kind.Number],
      ['EOF', Kind.Eof],
    ]

    const lexer = new Lexer(input)

    for (const [expectedLiteral, expectedToken] of tests) {
      const token = lexer.nextToken()

      expect(token.kind).toBe(expectedToken)
      expect(token.literal).toBe(expectedLiteral)
    }
  })

  describe('valid json tests', () => {
    const tests: { input: string; expected: [unknown, Kind][] }[] = [
      {
        input: `{"value": "testUser"}`,
        expected: [
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          ['testUser', Kind.String],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"value": 100500}`,
        expected: [
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          [100500, Kind.Number],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"value": true}`,
        expected: [
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          [true, Kind.True],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"value": false}`,
        expected: [
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          [false, Kind.False],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"value": null}`,
        expected: [
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          [null, Kind.Null],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"array": [1,2,3]}`,
        expected: [
          ['{', Kind.BeginObject],
          ['array', Kind.String],
          [':', Kind.NameSeparator],
          ['[', Kind.BeginArray],
          [1, Kind.Number],
          [',', Kind.ValueSeparator],
          [2, Kind.Number],
          [',', Kind.ValueSeparator],
          [3, Kind.Number],
          [']', Kind.EndArray],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"obj": {"value": "abc"}}`,
        expected: [
          ['{', Kind.BeginObject],
          ['obj', Kind.String],
          [':', Kind.NameSeparator],
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          ['abc', Kind.String],
          ['}', Kind.EndObject],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"obj": {"value": "abc", "anotherValue": "testin"}}`,
        expected: [
          ['{', Kind.BeginObject],
          ['obj', Kind.String],
          [':', Kind.NameSeparator],
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          ['abc', Kind.String],
          [',', Kind.ValueSeparator],
          ['anotherValue', Kind.String],
          [':', Kind.NameSeparator],
          ['testin', Kind.String],
          ['}', Kind.EndObject],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
      {
        input: `{"nestedObject": {"nestedArr1": [1,2,3], "nestedArr2": [4,5,6], "nestedObj": {"value": true}}}`,
        expected: [
          ['{', Kind.BeginObject],
          ['nestedObject', Kind.String],
          [':', Kind.NameSeparator],
          ['{', Kind.BeginObject],
          ['nestedArr1', Kind.String],
          [':', Kind.NameSeparator],
          ['[', Kind.BeginArray],
          [1, Kind.Number],
          [',', Kind.ValueSeparator],
          [2, Kind.Number],
          [',', Kind.ValueSeparator],
          [3, Kind.Number],
          [']', Kind.EndArray],
          [',', Kind.ValueSeparator],
          ['nestedArr2', Kind.String],
          [':', Kind.NameSeparator],
          ['[', Kind.BeginArray],
          [4, Kind.Number],
          [',', Kind.ValueSeparator],
          [5, Kind.Number],
          [',', Kind.ValueSeparator],
          [6, Kind.Number],
          [']', Kind.EndArray],
          [',', Kind.ValueSeparator],
          ['nestedObj', Kind.String],
          [':', Kind.NameSeparator],
          ['{', Kind.BeginObject],
          ['value', Kind.String],
          [':', Kind.NameSeparator],
          [true, Kind.True],
          ['}', Kind.EndObject],
          ['}', Kind.EndObject],
          ['}', Kind.EndObject],
          ['EOF', Kind.Eof],
        ],
      },
    ]

    test.each(tests)('input: $input', ({ input, expected }) => {
      const lexer = new Lexer(input)

      for (const [expectedLiteral, expectedToken] of expected) {
        const token = lexer.nextToken()

        expect(token.kind).toBe(expectedToken)
        expect(token.literal).toBe(expectedLiteral)
      }
    })
  })
})
