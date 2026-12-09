function is_valid_time(time) {
    return /^\d{2}:\d{2}$/.test(time);
}

export function slots(start, end, minutes) {
    if (!(Number.isInteger(minutes) && minutes > 0 && is_valid_time(start) && is_valid_time(end))) {
        throw new RangeError("Invalid input.");
    }
    start = start.split(":");
    end = end.split(":");
    if (!(Number(start[0]) < 24 && Number(start[1]) < 60 && Number(end[0]) < 24 && Number(end[1]) < 60)) {
        throw new RangeError("Invalid input.");
    }
    start = Number(start[0]) * 60 + Number(start[1]);
    end = Number(end[0]) * 60 + Number(end[1]);
    if (start >= end) {
        throw new RangeError("Invalid input.");
    }
    const slots = [];
    while (start <= end - minutes) {
        const hour = String((start - start % 60) / 60).padStart(2, "0");
        const minute = String(start % 60).padStart(2, "0");
        slots.push(`${hour}:${minute}`);
        start += minutes;
    }
    return slots;
}
