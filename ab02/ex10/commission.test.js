import { test, describe } from "node:test"
import { strict as assert } from "node:assert/strict"
import { commission } from "./commission.js"

describe("fn:commission", () => {
    test("should return { 6000, 1260, 7260 }", () =>
        assert.deepStrictEqual(
            commission(400000),
            { excl: 6000, vat: 1260, incl: 7260 }
        ))
})
