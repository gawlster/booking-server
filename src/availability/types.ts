import { DateString } from "@/date/date";

type Weekday = "Monday" | "Tuesday" | "Wednesday" | "Thursday" | "Friday" | "Saturday" | "Sunday";

export type Availability = {
    mondayDateString: DateString;
    days: {
        day: Weekday;
        slots: {
            startTime: string;
            endTime: string;
        }[];
    }[];
    bookingIds: string[];
}

export function getDateStringFromMondayDateStringAndWeekday(mondayDateString: DateString, weekday: Weekday): DateString {
    if (weekday === "Monday") return mondayDateString;
    const [year, month, day] = mondayDateString.split("-").map(Number);
    const date = new Date(year, month - 1, day);
    const dayOffset = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].indexOf(weekday);
    date.setDate(date.getDate() + dayOffset);
    const newYear = date.getFullYear();
    const newMonth = date.getMonth() + 1;
    const newDay = date.getDate();
    return `${newYear}-${newMonth}-${newDay}`;
}
