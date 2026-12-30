import test from 'node:test'
import assert from 'node:assert/strict'
import {chooseImage, remainingSeconds} from '../src/utils/game.mjs'
test('chooses a different image and handles an empty pool', () => {
  const images = [{id:1},{id:2},{id:3}]
  assert.equal(chooseImage(images, 1, () => 0).id, 2)
  assert.equal(chooseImage(images, 1, () => 0.99).id, 3)
  assert.equal(chooseImage([{id:1}], 1), null)
})
test('timer accounts for delayed ticks and stops at zero', () => {
  assert.equal(remainingSeconds(60000, 1001), 59)
  assert.equal(remainingSeconds(60000, 59001), 1)
  assert.equal(remainingSeconds(60000, 70000), 0)
})
