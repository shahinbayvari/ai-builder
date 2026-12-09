export function monthlyPayment(loan, ratePct, years = 30) {
    if (Number.isFinite(loan) && loan >= 0 && Number.isFinite(ratePct) && ratePct >= 0 && Number.isInteger(years) && years > 0) {
        const rate = ratePct / 100 / 12;
        const n_months = years * 12;
        if (rate === 0) {
            return Math.round((loan / n_months) * 100) / 100;
        }
        let payment = (loan * rate) / (1 - (1 + rate)**(-n_months));
        return Math.round(payment * 100) / 100;
    } else {
        throw new RangeError("Invalid loan, rate or years.");
    }
}
