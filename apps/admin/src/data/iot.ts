import { IoTDevice } from "@/types";

export const mockIotDevices: IoTDevice[] = [
    {
        id: "IOT-001",
        name: "Traffic Sensor - Bole",
        type: "Traffic",
        status: "Active",
        location: { lat: 9.0054, lng: 38.7636 },
        lastReading: {
            vehicleCount: 120,
            averageSpeed: 25,
        }
    },
    {
        id: "IOT-002",
        name: "Air Quality - Piazza",
        type: "Air Quality",
        status: "Active",
        location: { lat: 9.0348, lng: 38.7525 },
        lastReading: {
            aqi: 78,
            pm25: 23,
        }
    },
    {
        id: "IOT-003",
        name: "Waste Bin - Stadium",
        type: "Waste",
        status: "Inactive",
        location: { lat: 9.0103, lng: 38.7604 },
        lastReading: {
            fillLevel: 95,
        }
    }
]
