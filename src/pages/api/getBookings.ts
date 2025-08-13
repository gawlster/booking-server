import { handleCors } from "@/lib/cors";
import { NextApiRequest, NextApiResponse } from "next";

// TODO: Needs to be protected for the admin user only
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    const shouldReturn = await handleCors(req, res);
    if (shouldReturn) return;
    if (req.method !== "GET") {
        res.setHeader("Allow", ["GET"]);
        return res.status(405).json({ message: "Method Not Allowed" });
    }

    // TODO: Add osme kind of filter for date range, status, pagination, etc.

    // Fetch bookings from the database (this is a placeholder, replace with actual DB call)
    // Only get bookings in the future
    const bookings = [
        {
            id: 1,
            date: "2024-06-10",
            startTime: "10:00",
            endTime: "11:00",
            customerName: "John Doe"
        },
        {
            id: 2,
            date: "2024-06-11",
            startTime: "14:00",
            endTime: "15:00",
            customerName: "Jane Smith"
        }
    ];

    return res.status(200).json({ message: "Bookings fetched successfully", bookings });
}
