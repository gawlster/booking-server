export function isDateString(date: string): date is DateString {
    const parts = date.split("-");
    if (parts.length !== 3) return false;
    const [year, month, day] = parts.map(Number);
    if (
        isNaN(year) ||
        isNaN(month) ||
        isNaN(day) ||
        year < 1000 ||
        year > 9999 ||
        month < 1 ||
        month > 12 ||
        day < 1 ||
        day > 31
    ) {
        return false;
    }
    return true;
}

export function getDateString(date: Date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}

export function isValidMondayDateString(dateString: DateString): boolean {
    const date = parseDateWithoutTimezone(dateString);
    if (isNaN(date.getTime())) return false; // Invalid date
    console.log({
        dateString,
        month: date.getMonth(),
        day: date.getDate(),
        year: date.getFullYear(),
        dayOfWeek: date.getDay(),
    });
    return date.getDay() === 1; // Check if it's a Monday
}

export type DateString = `${number}-${number}-${number}`;
export type WeekId = DateString;

export function parseDateWithoutTimezone(dateString: DateString): Date {
    const parts = dateString.split("-");
    if (parts.length !== 3) throw new Error("Invalid date string format");
    const [year, month, day] = parts.map(Number);
    const date = new Date(year, month - 1, day);
    const userTimezoneOffset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() + userTimezoneOffset);
}
