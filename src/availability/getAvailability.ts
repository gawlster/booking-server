import { DateString, isValidMondayDateString } from "@/date/date";
import { getAvailabilityCollection } from "@/lib/mongodb";

export async function getAvailabilityForWeek(mondayDateString: DateString) {
    if (!isValidMondayDateString(mondayDateString)) {
        throw new Error("Invalid mondayDateString format. It should be a valid date string representing a Monday.");
    }
    const availabilityCollection = await getAvailabilityCollection();
    const availability = await availabilityCollection.findOne({ mondayDateString });
    if (availability) {
        console.log("Found availability for week starting on: ", mondayDateString);
        return availability;
    }
    console.log("No availability found for week starting on: ", mondayDateString);
    return null;
}
