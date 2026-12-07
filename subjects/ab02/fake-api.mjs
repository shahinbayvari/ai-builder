// Fake listings API for ab02 ex07. Don't modify this file.
//
//   import { getListing } from "../../subjects/ab02/fake-api.mjs";
//   const listing = await getListing(3);
//
// getListing(id) returns a Promise. It resolves after 100–300 ms with the
// listing from listings.json, or rejects with an Error if the id doesn't exist.

import { readFile } from "node:fs/promises";

const data = JSON.parse(
  await readFile(new URL("./listings.json", import.meta.url), "utf8"),
);

export function getListing(id) {
  const delay = 100 + ((Number(id) * 73) % 201);
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const listing = data.find((l) => l.id === id);
      if (listing) resolve(structuredClone(listing));
      else reject(new Error(`listing ${id} not found`));
    }, delay);
  });
}
