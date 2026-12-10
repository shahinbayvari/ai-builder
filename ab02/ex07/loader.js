import { getListing } from "../../subjects/ab02/fake-api.mjs";

export async function loadInOrder(ids) {
    const listings = [];
    for (const id of ids) listings.push(await getListing(id));
    return listings;
}

export async function loadAll(ids) {
    return Promise.all(ids.map(getListing));
}

export async function loadReport(ids) {
    const result = await Promise.allSettled(ids.map(getListing));
    const found = [];
    const missing = [];
    for (const [i, r] of result.entries()) {
        if (r.status === "fulfilled") found.push(r.value);
        else missing.push(ids[i]);
    }
    return { found, missing };
}
