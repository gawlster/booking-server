# API Documentation

This document describes the available API endpoints, their request formats, and expected responses.

---

## **1. GET `/api/getAvailability`**

Fetches the availability for a given week.

### **Query Parameters**
| Name | Type | Required | Description |
|------|------|----------|-------------|
| `date` | `string` | ✅ | A date string in `YYYY-MM-DD` format. Determines the week for which availability will be fetched. |

### **Request Example**
```http
GET /api/getAvailability?date=2024-06-10
```

### **Response Example**
```json
{
  "message": "Availability fetched successfully",
  "availability": [
    {
      "day": "Monday",
      "slots": [
        { "startTime": "10:00", "endTime": "11:00" }
      ]
    }
  ]
}
```

### **Response Codes**
- `200 OK` – Availability fetched successfully.
- `400 Bad Request` – Invalid date format.
- `405 Method Not Allowed` – Only `GET` is supported.

---

## **2. GET `/api/getBookings`**

Retrieves all upcoming bookings.  
> **Note:** This endpoint should be restricted to admin users only.

### **Query Parameters**
_None currently supported — future versions may allow filters such as date range, status, and pagination._

### **Request Example**
```http
GET /api/getBookings
```

### **Response Example**
```json
{
  "message": "Bookings fetched successfully",
  "bookings": [
    {
      "id": 1,
      "date": "2024-06-10",
      "startTime": "10:00",
      "endTime": "11:00",
      "customerName": "John Doe"
    },
    {
      "id": 2,
      "date": "2024-06-11",
      "startTime": "14:00",
      "endTime": "15:00",
      "customerName": "Jane Smith"
    }
  ]
}
```

### **Response Codes**
- `200 OK` – Bookings fetched successfully.
- `405 Method Not Allowed` – Only `GET` is supported.

---

## **3. POST `/api/requestBooking`**

Submits a booking request.

### **Request Body**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `fullName` | `string` | ✅ | Customer’s full name. |
| `email` | `string` | ✅ | Customer’s email address. |
| `phoneNumber` | `string` | ✅ | Customer’s phone number. |
| `communicationPreference` | `"email"` \| `"phone"` \| `"both"` | ✅ | Preferred communication method. |
| `appointmentType` | `string` | ✅ | Type of appointment (definition depends on system). |
| `startTime` | `string` | ✅ | Start time in `HH:MM` format. |
| `endTime` | `string` | ✅ | End time in `HH:MM` format. |
| `date` | `string` | ✅ | Appointment date in `YYYY-MM-DD` format. |

_All 8 fields must be present — extra fields are not allowed._

### **Request Example**
```http
POST /api/requestBooking
Content-Type: application/json

{
  "fullName": "Alice Johnson",
  "email": "alice@example.com",
  "phoneNumber": "555-1234",
  "communicationPreference": "email",
  "appointmentType": "consultation",
  "startTime": "14:00",
  "endTime": "15:00",
  "date": "2024-06-15"
}
```

### **Response Example**
```json
{
  "message": "Booking request received",
  "booking": {
    "id": "",
    "status": "pending",
    "createdAt": "2024-06-01T12:00:00.000Z",
    "updatedAt": "2024-06-01T12:00:00.000Z",
    "fullName": "Alice Johnson",
    "email": "alice@example.com",
    "phoneNumber": "555-1234",
    "communicationPreference": "email",
    "appointmentType": "consultation",
    "startTime": "14:00",
    "endTime": "15:00",
    "date": "2024-06-15"
  }
}
```

### **Response Codes**
- `200 OK` – Booking request accepted.
- `400 Bad Request` – Invalid or missing request body fields.
- `405 Method Not Allowed` – Only `POST` is supported.

---

## **4. POST `/api/updateAvailability`**

Updates the availability schedule for a week.  
> **Note:** This endpoint should be restricted to admin users only.

### **Request Body**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `mondayDateString` | `string` | ✅ | The date string (`YYYY-MM-DD`) for Monday of the week being updated. |
| `days` | `Array<DayAvailability>` | ✅ | Availability for each day of the week. |

#### **DayAvailability**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `day` | `"Monday"` \| `"Tuesday"` \| `"Wednesday"` \| `"Thursday"` \| `"Friday"` \| `"Saturday"` \| `"Sunday"` | ✅ | Day of the week. |
| `slots` | `Array<TimeSlot>` | ✅ | List of available time slots. |

#### **TimeSlot**
| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `startTime` | `string` | ✅ | Start time in `HH:MM` format. |
| `endTime` | `string` | ✅ | End time in `HH:MM` format. |

### **Request Example**
```http
POST /api/updateAvailability
Content-Type: application/json

{
  "mondayDateString": "2024-06-10",
  "days": [
    {
      "day": "Monday",
      "slots": [
        { "startTime": "10:00", "endTime": "11:00" },
        { "startTime": "14:00", "endTime": "15:00" }
      ]
    },
    {
      "day": "Tuesday",
      "slots": []
    }
  ]
}
```

### **Response Example**
```json
{
  "message": "Availability updated successfully"
}
```

### **Response Codes**
- `200 OK` – Availability updated successfully.
- `400 Bad Request` – Invalid request body.
- `405 Method Not Allowed` – Only `POST` is supported.

---
