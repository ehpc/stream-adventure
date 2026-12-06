var spawn = require('child_process').spawn
var path = require('path')
var assert = require('node:assert/strict')
var test = require('node:test')

var adventures = require('../menu.json')
adventures.forEach(function (name) {
  test(name, async function () {
    var file = name.toLowerCase().replace(/\s+/g, '_') + '.js'
    var solution = path.join(__dirname, 'solutions', file)
    var selected = await run(['select', name])
    var verified = await run(['verify', solution])
    assert.equal(selected, 0)
    assert.equal(verified, 0)
  })
})

function run (args) {
  args.unshift(path.join(__dirname, '../bin/cmd.js'))
  return new Promise(function (resolve, reject) {
    var ps = spawn(process.execPath, args)
    ps.once('error', reject)
    ps.once('exit', resolve)
    ps.stderr.pipe(process.stderr)
  })
}
