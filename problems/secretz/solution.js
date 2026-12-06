const crypto = require('crypto')
const tar = require('tar')

const cipher = process.argv[2]
const key = process.argv[3]
const iv = process.argv[4]
const input = process.stdin.pipe(crypto.createDecipheriv(cipher, key, iv))

async function main () {
  for await (const entry of tar.entries(input, { strict: true })) {
    if (entry.type !== 'File') continue
    const hash = crypto.createHash('md5')
    for await (const chunk of entry.body) hash.update(chunk)
    console.log(hash.digest('hex') + ' ' + entry.path)
  }
}

main().catch(function (err) {
  console.error(err)
  process.exitCode = 1
})
