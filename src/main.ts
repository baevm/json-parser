import * as readline from 'node:readline/promises'
import { stdin as input, stdout as output } from 'node:process'
import { Lexer } from './lexer'
import { Parser } from './parser'

const rl = readline.createInterface({ input, output })

async function main() {
  console.log('Welcome to JSON parser!')

  while (true) {
    const json = await rl.question('>> ')

    if (json.toLowerCase() === 'exit') {
      break
    }

    if (json.trim() === '') {
      continue
    }

    try {
      const parsedJson = parse(json)
      console.log(parsedJson)
    } catch (e: unknown) {
      console.error(e)
    }
  }
  rl.close()
}

main()

const parse = (data: string) => {
  const lexer = new Lexer(data)
  const parser = new Parser(lexer)
  return parser.parse()
}
