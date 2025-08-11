import { Booking } from "./types";

export async function saveBooking(booking: Booking) {
    // save to the database
    console.log("Saving booking: ", booking);
    return booking;
}
