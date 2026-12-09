import { formatEuro } from "../ex01/formatEuro.js";

export function countByCity(listings) {
    return listings.reduce((counts, listing) => {
        const city = listing.city;
        counts[city] = (counts[city] ?? 0) + 1;
        return counts;
    }, {});
}

export function describe({street, city, rooms, m2, price}) {
    const r = rooms === 1 ? "room" : "rooms";
    return `${street}, ${city} · ${rooms} ${r} · ${m2} m² · ${formatEuro(price)}`;
}

export function withPrice(listing, price) {
    const newListing = { ...listing };
    newListing.price = price;
    return newListing;
}
