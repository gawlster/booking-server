import { getAvailabilityForWeek } from "@/availability/getAvailability";
import { saveAvailability } from "@/availability/saveAvailability";
import { Availability } from "@/availability/types";
import { isDateString } from "@/date/date";
import { handleCors } from "@/lib/cors";
import { NextApiRequest, NextApiResponse } from "next";

// TODO: Needs to be protected for the admin user only
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const shouldReturn = await handleCors(req, res);
    if (shouldReturn) return;
    if (req.method !== "POST") {
        res.setHeader("Allow", ["POST"]);
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    if (!validateRequestBody(req.body)) {
        return res.status(400).json({ message: "Invalid request body" });
    }

    // Do checks to make sure availability isn't overlapping with any bookings and make sure all the slots are valid

    const prevData = await getAvailabilityForWeek(req.body.mondayDateString);
    await saveAvailability({
        ...req.body,
        bookingIds: prevData?.bookingIds || []
    });

    return res.status(200).json({ message: "Availability updated successfully" });
}

function validateRequestBody(body: any): body is Omit<Availability, "bookingIds"> {
    return (
        body &&
        typeof body.mondayDateString === "string" &&
        isDateString(body.mondayDateString) &&
        Array.isArray(body.days) &&
        body.days.every((day: any) =>
            typeof day.day === "string" &&
            ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"].includes(day.day) &&
            Array.isArray(day.slots) &&
            day.slots.every((slot: any) =>
                typeof slot.startTime === "string" &&
                typeof slot.endTime === "string"
            )
        )
    );
}
