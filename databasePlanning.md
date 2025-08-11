NoSQL database option:

```json
Availability:<week>
{
    days: {
        date: Date,
        slots: [time]
    }[],
    bookings: [Booking:<id>],
}

Booking:<id>
{
    id: string,
    email: string,
    phoneNumber: string,
    fullName: string,
    reasonForAppointment: string, // Could be an enum maybe
    status: "pending" | "confirmed" | "rejected" | "cancelled",
    appointmentDate: Date,
    appointmentStartTime: time,
    appointmentEndTime: time,
    createdAt: Date,
    updatedAt: Date,
}
```


Constant data:

```json
{
    adminUsername: "admin",
    adminPassword: "admin123",
}
```
