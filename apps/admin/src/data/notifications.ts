import { Notification } from "@/types";

export const mockNotifications: Notification[] = [
    {
        id: "1",
        title: "New Issue Reported",
        description: "A new issue 'IS-104' has been reported in your zone.",
        read: false,
        createdAt: "2026-04-02T11:05:00Z"
    },
    {
        id: "2",
        title: "Issue Assigned",
        description: "Issue 'IS-102' has been assigned to Elias Tesfaye.",
        read: true,
        createdAt: "2026-03-29T16:00:00Z"
    },
    {
        id: "3",
        title: "Maintenance Alert",
        description: "IoT device 'IOT-003' is scheduled for maintenance tomorrow.",
        read: false,
        createdAt: "2026-04-04T18:00:00Z"
    }
]
