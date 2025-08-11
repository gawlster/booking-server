import { getAvailabilityCollection } from "@/lib/mongodb";
import { Availability } from "./types";
import { isValidMondayDateString } from "@/date/date";

export async function saveAvailability(availability: Availability) {
    if (!isValidMondayDateString(availability.mondayDateString)) {
        throw new Error("Invalid mondayDateString format. It should be a valid date string representing a Monday.");
    }
    const availabilityCollection = await getAvailabilityCollection();
    const result = await availabilityCollection.updateOne(
        { mondayDateString: availability.mondayDateString },
        { $set: availability },
        { upsert: true }
    );
    console.log("Saved availability: ", availability, "Result: ", result);
    return availability;
}
