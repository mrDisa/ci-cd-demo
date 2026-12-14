import test from 'node:test'
import assert from 'node:assert/strict'
import {estimate} from './calc.mjs'
test('standard', () => assert.equal(estimate(8, 750), 6000))
test('fraction', () => assert.equal(estimate(1.25, 99.99), 124.99))
test('zero', () => assert.equal(estimate(0, 100), 0))
test('negative', () => assert.throws(() => estimate(-1, 100), RangeError))
test('missing', () => assert.throws(() => estimate(1, NaN), RangeError))
