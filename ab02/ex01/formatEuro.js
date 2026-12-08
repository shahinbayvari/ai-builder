export function formatEuro(n) {
    if (Number.isFinite(n)) {
        let formatted_n = "";
        let splitted_n = Math.abs(n).toFixed(2).split(".");
        let i = 0;

        for (i = splitted_n[0].length; i - 3 > 0; i -= 3) {
            formatted_n = "." + splitted_n[0].slice(i - 3, i) + formatted_n;
        }
        formatted_n = `${splitted_n[0].slice(0, i)}${formatted_n},${splitted_n[1]}`;
        if (n.toFixed(2) < 0) {
            formatted_n = `-${formatted_n}`;
        }
        return `€ ${formatted_n}`;
    } else {
        throw new TypeError("Input is not a number.");
    }
}
