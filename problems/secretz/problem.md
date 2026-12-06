An encrypted, gzipped tar file will be piped in on process.stdin. To beat this
challenge, for each file in the tar input, print a hex-encoded md5 hash of the
file contents followed by a single space followed by the file path, then a
newline.

You will receive the cipher algorithm name as process.argv[2], the cipher key as
process.argv[3] and the cipher initialization vector as process.argv[4].
You can pass these arguments directly through to `crypto.createDecipheriv()`.

The `tar` module from npm can read a gzip-compressed tar stream automatically.
Its `entries()` function returns an async iterator. Each entry has a `type`, a
`path`, and a readable `body` stream. Consume a file's body before advancing to
the next entry; unread bodies are skipped when the iterator advances.

```js
const tar = require('tar')
const fs = require('fs')

async function list () {
    for await (const entry of tar.entries(fs.createReadStream('file.tar.gz'))) {
        console.log(entry.type, entry.path)
        if (entry.type === 'File') {
            for await (const chunk of entry.body) {
                console.log(chunk)
            }
        }
    }
}

list().catch(console.error)
```

Use `crypto.createHash('md5')` to generate a hash of the file contents and
`hash.digest('hex')` to get its hexadecimal representation.

Make sure to run `npm install tar` in the directory where your solution file
lives. The current version of `tar` requires Node.js 22 or later.
