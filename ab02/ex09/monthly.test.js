import { strict as assert } from "node:assert/strict";
import { test } from "node:test";
import { monthlyPayment } from "../ex02/monthly.js";

test("0% rate", () => {
    assert.strictEqual(monthlyPayment(300000, 0, 25), 1000);
});

test("default 30 years", () => {
    assert.strictEqual(monthlyPayment(300000, 7), 1995.91);
});

test("negative percentage", () => {
    assert.throws(() => {
        monthlyPayment(300000, -3);
    }, RangeError);
});

test("year as text", () => {
    assert.throws(() => {
        monthlyPayment(300000, 3, "year");
    }, RangeError);
});

test("year as non-integer", () => {
    assert.throws(() => {
        monthlyPayment(300000, 3, 7.5);
    }, RangeError);
});

test("loan as text", () => {
    assert.throws(() => {
        monthlyPayment("300000", 3, 7);
    }, RangeError);
});
