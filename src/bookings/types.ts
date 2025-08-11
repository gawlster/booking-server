import { DateString } from "@/date/date";

export type AppointmentType = string; // TODO: Define specific appointment types

export type Booking = {
    id: string;
    fullName: string;
    email: string;
    phoneNumber: string;
    communicationPreference: "email" | "phone" | "both";
    appointmentType: AppointmentType;
    startTime: string;
    endTime: string;
    date: DateString;
    status: "pending" | "confirmed" | "rejected" | "cancelled";
    createdAt: Date;
    updatedAt: Date;
}

export type RequestBookingBody = Omit<Booking, "id" | "status" | "createdAt" | "updatedAt">;
