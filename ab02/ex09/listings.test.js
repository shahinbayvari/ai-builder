import { strict as assert } from "node:assert/strict";
import test, { describe } from "node:test";
import { addresses, averagePrice, cheapest, forSale, inCity } from "../ex04/listings.js";

const listings = [
    {id: "1", street: "Kerkstraat 7", city: "Hilversum", price: 1000000.05, status: "for sale"},
    {id: "1", street: "Johanstraat 17", city: "Utrecht", price: 100000.07, status: "for sale"},
    {id: "1", street: "Kerkstraat 7", city: "utrecht", price: 300000.94, status: "sold"}
];

describe("forSale", () => {
    const testListings = [
        {id: "1", street: "Kerkstraat 7", city: "Hilversum", price: 1000000.05, status: "for sale"},
        {id: "1", street: "Johanstraat 17", city: "Utrecht", price: 100000.07, status: "for sale"}
    ];
    test("should return elements with status: for sale", () => {
        assert.deepStrictEqual(forSale(listings), testListings);
    });
});

describe("inCity", () => {
    const testListings = [
        {id: "1", street: "Johanstraat 17", city: "Utrecht", price: 100000.07, status: "for sale"},
        {id: "1", street: "Kerkstraat 7", city: "utrecht", price: 300000.94, status: "sold"}
    ];
    test("should return elements with city: u/Utrecht", () => {
        assert.deepStrictEqual(inCity(listings, "Utrecht"), testListings);
    });
});

describe("cheapest", () => {
    const testListings = [
        {id: "1", street: "Johanstraat 17", city: "Utrecht", price: 100000.07, status: "for sale"},
        {id: "1", street: "Kerkstraat 7", city: "utrecht", price: 300000.94, status: "sold"}
    ];
    test("should return cheapest two listings, cheapest first", () => {
        assert.deepStrictEqual(cheapest(listings, 2), testListings);
    });

    const copyListings = [
        {id: "1", street: "Kerkstraat 7", city: "Hilversum", price: 1000000.05, status: "for sale"},
        {id: "1", street: "Johanstraat 17", city: "Utrecht", price: 100000.07, status: "for sale"},
        {id: "1", street: "Kerkstraat 7", city: "utrecht", price: 300000.94, status: "sold"}
    ];
    test("input array should not be altered", () => {
        cheapest(listings, 2);
        assert.deepStrictEqual(listings, copyListings);
    });
});

describe("averagePrice", () => {
    test("should return null", () => {
        assert.deepStrictEqual(averagePrice([]), null);
    });

    test("should return correct average price", () => {
        assert.deepStrictEqual(averagePrice(listings), 466667);
    });
});

describe("addresses", () => {
    const testAddresses = [
        "Kerkstraat 7, Hilversum",
        "Johanstraat 17, Utrecht",
        "Kerkstraat 7, utrecht"
    ]
    test("should return street, address", () => {
        assert.deepStrictEqual(addresses(listings), testAddresses);
    });
});
