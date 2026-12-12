// Written by an AI assistant for ab02 ex10. It contains exactly 3 bugs.
//
// commission(price, ratePct = 1.5, minimum = 2500)
//   Makelaardij Voorbeeld charges ratePct percent of the sale price, but never
//   less than `minimum` euros. 21% VAT comes on top.
//   Returns { excl, vat, incl } in euros, each rounded to cents.
//   Throws a RangeError when price isn't a positive, finite number.

const VAT_RATE = 0.21;

function roundCents(x) {
  return Math.round(x * 100) / 100;
}

export function commission(price, ratePct = 1.5, minimum = 2500) {
  if (typeof price !== "number" || !Number.isFinite(price) || price <= 0) {
    throw new RangeError("commission: price must be a positive number");
  }
  const fee = price * (ratePct / 100);
  const excl = roundCents(Math.max(fee, minimum));
  const vat = roundCents(excl * VAT_RATE);
  return { excl, vat, incl: roundCents(excl + vat) };
}
