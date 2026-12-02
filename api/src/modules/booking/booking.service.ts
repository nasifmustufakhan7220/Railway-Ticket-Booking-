import type { Booking } from "./booking.model.ts";

const loadAllBookings = async (): Promise<Booking[]> => {
  return fakeBooking;
}


export default {
  loadAllBookings
}

const fakeBooking: Booking[] = [
  {
    "_id": "674a1b2c3d4e5f6071829301",
    "userId": "user_674a1b2c3d4e5f6071829301",
    "trainId": "674a1b2c3d4e5f6071829301",
    "providerTransactionId": "TXN_20261202_A8F4K2",
    "status": "PENDING_PAYMENT",
    "quantity": 2,
    "tickets": [
      {
        "passengerName": "Rahim Ahmed"
      },
      {
        "passengerName": "Karim Ahmed"
      }
    ],
    "totalPaid": null,
    "bookingReference": null,
    "paymentSucceededAt": null,
    "confirmedAt": null,
    "refundNotice": null,
    "createdAt": "2026-12-02T04:00:00.000Z",
    "updatedAt": "2026-12-02T04:00:00.000Z"
  },
  {
    "_id": "674a1b2c3d4e5f6071829302",
    "userId": "user_674a1b2c3d4e5f6071829302",
    "trainId": "674a1b2c3d4e5f6071829302",
    "providerTransactionId": "TXN_20261202_B9C5L3",
    "status": "CONFIRMED",
    "quantity": 1,
    "tickets": [
      {
        "passengerName": "Fatema Akter"
      }
    ],
    "totalPaid": {
      "amountMinor": 65000,
      "currency": "BDT"
    },
    "bookingReference": "BK-2026-000001",
    "paymentSucceededAt": "2026-12-02T04:15:00.000Z",
    "confirmedAt": "2026-12-02T04:15:02.000Z",
    "refundNotice": null,
    "createdAt": "2026-12-02T04:10:00.000Z",
    "updatedAt": "2026-12-02T04:15:02.000Z"
  },
  {
    "_id": "674a1b2c3d4e5f6071829303",
    "userId": "user_674a1b2c3d4e5f6071829303",
    "trainId": "674a1b2c3d4e5f6071829303",
    "providerTransactionId": "TXN_20261202_C7D2M4",
    "status": "PAID_UNCONFIRMED",
    "quantity": 2,
    "tickets": [
      {
        "passengerName": "Nusrat Jahan"
      },
      {
        "passengerName": "Sadia Jahan"
      }
    ],
    "totalPaid": {
      "amountMinor": 90000,
      "currency": "BDT"
    },
    "bookingReference": null,
    "paymentSucceededAt": "2026-12-02T04:30:00.000Z",
    "confirmedAt": null,
    "refundNotice": {
      "code": "REFUND_48H",
      "shownAt": "2026-12-02T04:30:05.000Z"
    },
    "createdAt": "2026-12-02T04:25:00.000Z",
    "updatedAt": "2026-12-02T04:30:05.000Z"
  }
]