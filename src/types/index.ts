
export type UserRole = "Federal Admin" | "Regional Admin" | "Zonal Admin" | "Woreda Admin" | "Technician";

export type IssueStatus = "Reported" | "Verified" | "Assigned" | "In Progress" | "Resolved" | "Closed";

export type IssueType = "Road damage" | "Water leakage" | "Electricity problems" | "Garbage management" | "Drainage problems";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Issue {
  id: string;
  title: string;
  type: IssueType;
  status: IssueStatus;
  location: {
    lat: number;
    lng: number;
  };
  reportedBy: User;
  assignedTo?: User;
  createdAt: string;
  updatedAt: string;
  description: string;
  images: string[];
}

export interface IoTDevice {
    id: string;
    name: string;
    type: 'Traffic' | 'Air Quality' | 'Waste';
    status: 'Active' | 'Inactive' | 'Maintenance';
    location: {
        lat: number;
        lng: number;
    };
    lastReading: any;
}

export interface Notification {
    id: string;
    title: string;
    description: string;
    read: boolean;
    createdAt: string;
}
