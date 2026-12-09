export function forSale(listings) {
    return listings.filter((listing) => listing.status === "for sale");
}

export function inCity(listings, city) {
    city = city.toLowerCase();
    return listings.filter((listing) => listing.city.toLowerCase() === city);
}

export function cheapest(listings, n) {
    return listings.toSorted((a, b) => a.price - b.price).slice(0, n);
}

export function averagePrice(listings) {
    if (listings.length === 0) return null;
    const total = listings.reduce((sum, listing) => sum + listing.price, 0);
    return Math.round(total / listings.length);
}

export function addresses(listings) {
    return listings.map((listing) => `${listing.street}, ${listing.city}`);
}
