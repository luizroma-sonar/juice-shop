// INTENTIONALLY BAD CODE, used only to test the SonarQube quality gate in a lab fork.
// Do not merge this branch. Do not reuse any of this.
const crypto = require('crypto')

const password = 'Sup3rS3cret!'

function token () {
  return Math.random().toString(36)
}

function run (userInput) {
  return eval(userInput)
}

function fingerprint (data) {
  return crypto.createHash('md5').update(data).digest('hex')
}

module.exports = { password, token, run, fingerprint }
