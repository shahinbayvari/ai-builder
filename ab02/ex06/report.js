import { readFile } from "node:fs/promises";
import { countByCity } from "../ex05/summary.js";

export async function report() {
    if (process.argv.length !== 3) {
        console.error("usage: report.js <file>");
        process.exitCode = 2;
        return;
    }
    let json;
    try {
        json = await readFile(process.argv[2], { encoding: "utf8" });
    } catch {
        console.error(`error: cannot read ${process.argv[2]}`);
        process.exitCode = 1;
        return;
    }
    let listings;
    try {
        listings = JSON.parse(json);
    } catch {
        console.error(`error: ${process.argv[2]} is not valid JSON`);
        process.exitCode = 1;
        return;
    }
    if (!Array.isArray(listings)) {
        console.error(`error: ${process.argv[2]} is not a list of listings`);
        process.exitCode = 1;
        return;
    }
    const counts = countByCity(listings);
    let total = 0;
    for (const city of Object.keys(counts).sort((a, b) => a.localeCompare(b))) {
        const count = counts[city];
        total += count;
        console.log(`${city}: ${count}`);
    }
    console.log(`Total: ${total}`);
}

await report();
