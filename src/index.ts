import { startDaemon, runFetch } from './daemon.js'
import { getLiveContext } from './inject.js'

const command = process.argv[2]

async function main() {
  if (command === 'start') {
    startDaemon()
  } else if (command === 'fetch') {
    await runFetch()
  } else if (command === 'context') {
    console.log(getLiveContext())
  } else {
    console.log('Commands: fetch | start | context')
  }
}

main()