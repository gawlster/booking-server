import { getAvailabilityForWeek } from "@/availability/getAvailability";
import { isDateString } from "@/date/date";
import { handleCors } from "@/lib/cors";
import { NextApiRequest, NextApiResponse } from "next";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const shouldReturn = await handleCors(req, res);
    if (shouldReturn) return;
    if (req.method !== "GET") {
        res.setHeader("Allow", ["GET"]);
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    const { date } = req.query;
    if (typeof date !== "string" || !isDateString(date)) {
        return res.status(400).json({ message: "Invalid date format" });
    }
    const availability = await getAvailabilityForWeek(date);

    return res.status(200).json({ message: "Availability fetched successfully", availability });
}
