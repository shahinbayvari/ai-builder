import { test, describe } from "node:test"
import { strict as assert } from "node:assert/strict"
import { commission } from "./commission.js"

describe("fn:commission", () => {
    test("should return { 6000, 1260, 7260 }", () => {
        assert.deepStrictEqual(
            commission(400000),
            { excl: 6000, vat: 1260, incl: 7260 }
        )
    })

    test("should return { 2500, 525, 3025 }", () => {
        assert.deepStrictEqual(
            commission(1000),
            { excl: 2500, vat: 525, incl: 3025 }
        )
    })

    test("should return { 15000, 3150, 18150 }", () => {
        assert.deepStrictEqual(
            commission(1000000),
            { excl: 15000, vat: 3150, incl: 18150 }
        )
    })

    test("input 200010", () => {
        assert.deepStrictEqual(
            commission(200010),
            { excl: 3000.15, vat: 630.03, incl: 3630.18 }
        )
    })
})
