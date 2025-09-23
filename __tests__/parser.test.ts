import { Parser } from '../src/parser'
import { Lexer } from '../src/lexer'

describe('Parser', () => {
  describe('valid json tests', () => {
    type TestCase = {
      input: string
      expected: unknown
    }

    const tests: TestCase[] = [
      // Single values
      // https://www.ietf.org/rfc/rfc7159.txt
      {
        input: `true`,
        expected: true,
      },
      {
        input: `false`,
        expected: false,
      },
      {
        input: `null`,
        expected: null,
      },
      {
        input: `"foo"`,
        expected: 'foo',
      },
      {
        input: `100500`,
        expected: 100500,
      },
      {
        input: `-123`,
        expected: -123,
      },
      {
        input: `3.14`,
        expected: 3.14,
      },
      {
        input: `1e10`,
        expected: 1e10,
      },

      // Object
      {
        input: `{}`,
        expected: {},
      },
      {
        input: `{"":0}`,
        expected: { '': 0 },
      },
      {
        input: `{"a":"b","a":"e"}`,
        expected: { a: 'e' },
      },
      {
        input: `{"value": "testUser"}`,
        expected: { value: 'testUser' },
      },
      {
        input: `{"numberValue": 123456}`,
        expected: { numberValue: 123456 },
      },
      {
        input: `{"negative": -456}`,
        expected: { negative: -456 },
      },
      {
        input: `{"pi": 3.14}`,
        expected: { pi: 3.14 },
      },
      {
        input: `1.5e-3`,
        expected: 1.5e-3,
      },
      {
        input: `{"trueValue": true}`,
        expected: { trueValue: true },
      },
      {
        input: `{"falseValue": false}`,
        expected: { falseValue: false },
      },
      {
        input: `{"nullValue": null}`,
        expected: { nullValue: null },
      },
      {
        input: `{"arrayValue": [1,2,6]}`,
        expected: { arrayValue: [1, 2, 6] },
      },
      {
        input: `{"keyOne": true, "keyTwo": false}`,
        expected: { keyOne: true, keyTwo: false },
      },
      {
        input: `{"arrayValue": [true , false , null]}`,
        expected: { arrayValue: [true, false, null] },
      },
      {
        input: `{"nestedObject": {"nestedKey": "hello"}}`,
        expected: { nestedObject: { nestedKey: 'hello' } },
      },
      {
        input: `{"nestedObject": {"nestedArr1": [1,2,3], "nestedArr2": [4,5,6], "nestedObj": {"value": true}}}`,
        expected: { nestedObject: { nestedArr1: [1, 2, 3], nestedArr2: [4, 5, 6], nestedObj: { value: true } } },
      },
      {
        input: `{ "nestedObject": { "nestedKey": [{ "someKey": "someValue" }] } }`,
        expected: { nestedObject: { nestedKey: [{ someKey: 'someValue' }] } },
      },
      {
        input: `  {  "key"  :  "value"  }  `,
        expected: { key: 'value' },
      },

      // Array
      {
        input: `[]`,
        expected: [],
      },
      {
        input: `[42]`,
        expected: [42],
      },
      {
        input: `["one"]`,
        expected: ['one'],
      },
      {
        input: `[1,2,3, null, true, false, "hi", {"keyInArray": "someValue", "nestedKey": {"arr": [9,9] }} ]`,
        expected: [1, 2, 3, null, true, false, 'hi', { keyInArray: 'someValue', nestedKey: { arr: [9, 9] } }],
      },
      {
        input: `[{}, {}, {"key": null} ]`,
        expected: [{}, {}, { key: null }],
      },
      {
        input: `[\n  1,\n  2,\n  3\n]`,
        expected: [1, 2, 3],
      },
    ]

    test.each(tests)('input: $input', ({ input, expected }) => {
      const lexer = new Lexer(input)
      const parser = new Parser(lexer)
      const result = parser.parse()

      expect(result).toStrictEqual(expected)
    })
  })

  describe('invalid json tests', () => {
    type TestCase = {
      input: string
    }

    const tests: TestCase[] = [
      {
        input: `{"x"::"b"}`,
      },
      {
        input: `{:"b"}`,
      },
      {
        input: `[,1]`,
      },
      {
        input: `[NaN]`,
      },
      {
        input: `{"id":0,}`,
      },
      {
        input: `{"id":0,,,,,}`,
      },
      {
        input: `{1:1}`,
      },
      {
        input: `{key: 'value'}`,
      },
    ]

    test.each(tests)('input: $input', ({ input }) => {
      expect(() => {
        const lexer = new Lexer(input)
        const parser = new Parser(lexer)
        parser.parse()
      }).toThrow()
    })
  })
})
