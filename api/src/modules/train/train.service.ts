import type { Train } from "./train.model.ts";



const loadAllTrains = async(): Promise<Train[]> =>{
    return fakeTrains;
}

export default{
    loadAllTrains
}

const fakeTrains: Train[] = [
  {
    "_id": "674a1b2c3d4e5f6071829301",
    "name": "Subarna Express",
    "number": "701",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "08:30",
    "arrivalTime": "17:45",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 50000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 45,
    "createdAt": "2026-12-01T08:00:00.000Z",
    "updatedAt": "2026-12-01T08:00:00.000Z"
  },
  {
    "_id": "674a1b2c3d4e5f6071829302",
    "name": "Sonar Bangla Express",
    "number": "787",
    "origin": "Dhaka",
    "destination": "Chattogram",
    "departureTime": "07:00",
    "arrivalTime": "12:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 65000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 72,
    "createdAt": "2026-12-01T09:00:00.000Z",
    "updatedAt": "2026-12-01T09:00:00.000Z"
  },
  {
    "_id": "674a1b2c3d4e5f6071829303",
    "name": "Parabat Express",
    "number": "709",
    "origin": "Dhaka",
    "destination": "Sylhet",
    "departureTime": "06:30",
    "arrivalTime": "13:00",
    "timezone": "Asia/Dhaka",
    "fare": {
      "amountMinor": 45000,
      "currency": "BDT"
    },
    "capacity": 100,
    "confirmedCount": 28,
    "createdAt": "2026-12-01T10:00:00.000Z",
    "updatedAt": "2026-12-01T10:00:00.000Z"
  }
]