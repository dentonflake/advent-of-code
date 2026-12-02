import { loadInput } from "../../lib/input.ts"

// Parse input into a string array
const program: string[] = loadInput(import.meta.url).split('')

const pattern = ['r', 'o', 'y', 'g', 'b', 'v']
const waypoints = [...pattern]

const sortProgram = (program: string[]) => program.sort((a, b) => {
  const order = ['r', 'v', 'b', 'g', 'y', 'o']
  return order.indexOf(a) - order.indexOf(b)
})

// Iterate through each instruction and add the total
const distance = sortProgram(program).reduce((total, instruction) => {

  waypoints.push(...pattern)

  waypoints.slice(total + 1).find(waypoint => {
    total += 1

    if (waypoint === instruction) {
      console.log(`Found ${instruction} at ${total}.`)
      return true
    }

    return false
  })

  return total
}, 0)

console.log(waypoints)
console.log('Total distance:', distance)