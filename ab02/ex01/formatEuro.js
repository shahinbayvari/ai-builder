export function formatEuro(n) {
    if (Number.isFinite(n)) {
        let formatted_n = "";
        let splitted_n = Math.abs(n).toFixed(2).split(".");
        let i = 0;

        for (i = splitted_n[0].length; i - 3 > 0; i -= 3) {
            formatted_n = "." + splitted_n[0].slice(i - 3, i) + formatted_n;
        }
        formatted_n = splitted_n[0].slice(0, i) + formatted_n;
        if (n < 0) {
            formatted_n = '-' + formatted_n;
        }
        return `€ ${formatted_n},${splitted_n[1]}`;
    } else {
        throw new TypeError("Input is not a number.");
    }
}

console.log(formatEuro(-12));
console.log(formatEuro(1250));
console.log(formatEuro(1234567.891));
console.log(formatEuro(0));
console.log(formatEuro("hello"));
