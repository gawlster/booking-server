import { saveBooking } from "@/bookings/saveBooking";
import { RequestBookingBody } from "@/bookings/types";
import { isDateString } from "@/date/date";
import { handleCors } from "@/lib/cors";
import { NextApiRequest, NextApiResponse } from "next";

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

    // Check if the requested slot is part of the availability
    // Update availability based on the booking request

    const booking = await saveBooking({
        ...req.body,
        id: "",
        status: "pending",
        createdAt: new Date(),
        updatedAt: new Date(),
    })

    return res.status(200).json({ message: "Booking request received", booking });
}

function validateRequestBody(body: any): body is RequestBookingBody {
    return (
        body &&
        typeof body.fullName === "string" &&
        typeof body.email === "string" &&
        typeof body.phoneNumber === "string" &&
        (body.communicationPreference === "email" ||
            body.communicationPreference === "phone" ||
            body.communicationPreference === "both") &&
        typeof body.appointmentType === "string" && // Adjust based on your AppointmentType definition
        typeof body.startTime === "string" &&
        typeof body.endTime === "string" &&
        typeof body.date === "string" &&
        isDateString(body.date) &&
        Object.keys(body).length === 8 // Ensure no extra fields are present
    )
}
