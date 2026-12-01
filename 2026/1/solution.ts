import { loadInput } from "../../lib/input.ts"

// Parse input into a number array
let input: number[] = loadInput(import.meta.url).split('\n').map(Number)

const counts = input.reduce<Map<number, number>>((acc, id) => {
  acc.set(id, (acc.get(id) ?? 0) + 1)
  return acc
}, new Map<number, number>())

const [[a], [b], [c]] = [...counts].sort(([, a], [, b]) => a - b)

console.log(a * b * c)