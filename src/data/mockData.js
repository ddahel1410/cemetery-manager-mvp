// Mock burial records for the search component
export const mockBurialRecords = [
  {
    id: 1,
    name: "John Smith",
    dateOfBirth: "1920-03-15",
    dateOfDeath: "1995-07-22",
    plotId: "A-101",
    location: { lat: 40.7128, lng: -74.0060 }
  },
  {
    id: 2,
    name: "Mary Johnson",
    dateOfBirth: "1935-08-12",
    dateOfDeath: "2010-11-05",
    plotId: "B-204",
    location: { lat: 40.7138, lng: -74.0070 }
  },
  {
    id: 3,
    name: "Robert Williams",
    dateOfBirth: "1942-01-30",
    dateOfDeath: "2018-05-17",
    plotId: "C-315",
    location: { lat: 40.7148, lng: -74.0080 }
  },
  {
    id: 4,
    name: "Elizabeth Brown",
    dateOfBirth: "1928-11-22",
    dateOfDeath: "2008-09-14",
    plotId: "A-203",
    location: { lat: 40.7158, lng: -74.0050 }
  },
  {
    id: 5,
    name: "James Davis",
    dateOfBirth: "1945-06-08",
    dateOfDeath: "2015-12-30",
    plotId: "D-412",
    location: { lat: 40.7118, lng: -74.0090 }
  },
  {
    id: 6,
    name: "Patricia Miller",
    dateOfBirth: "1950-04-25",
    dateOfDeath: "2020-03-18",
    plotId: "B-308",
    location: { lat: 40.7168, lng: -74.0065 }
  },
  {
    id: 7,
    name: "Michael Wilson",
    dateOfBirth: "1938-09-14",
    dateOfDeath: "2012-08-22",
    plotId: "C-219",
    location: { lat: 40.7108, lng: -74.0075 }
  },
  {
    id: 8,
    name: "Linda Moore",
    dateOfBirth: "1955-12-03",
    dateOfDeath: "2021-06-09",
    plotId: "A-405",
    location: { lat: 40.7178, lng: -74.0055 }
  }
];

// Mock upcoming burials/services
export const mockUpcomingBurials = [
  {
    id: 1,
    deceasedName: "Thomas Anderson",
    date: "2025-10-18",
    time: "10:00 AM",
    plotId: "B-512",
    service: "Full Service",
    family: "Anderson Family",
    contactPhone: "(555) 123-4567",
    notes: "Graveside service with military honors",
    status: "confirmed"
  },
  {
    id: 2,
    deceasedName: "Margaret Stevens",
    date: "2025-10-20",
    time: "2:00 PM",
    plotId: "C-208",
    service: "Direct Burial",
    family: "Stevens Family",
    contactPhone: "(555) 234-5678",
    notes: "Small family gathering",
    status: "confirmed"
  },
  {
    id: 3,
    deceasedName: "Robert Chen",
    date: "2025-10-22",
    time: "11:00 AM",
    plotId: "A-315",
    service: "Full Service",
    family: "Chen Family",
    contactPhone: "(555) 345-6789",
    notes: "Large service expected, 100+ attendees",
    status: "pending"
  },
  {
    id: 4,
    deceasedName: "Sarah Martinez",
    date: "2025-10-25",
    time: "9:30 AM",
    plotId: "D-104",
    service: "Cremation Interment",
    family: "Martinez Family",
    contactPhone: "(555) 456-7890",
    notes: "Urn placement only",
    status: "confirmed"
  },
  {
    id: 5,
    deceasedName: "William Foster",
    date: "2025-10-28",
    time: "1:00 PM",
    plotId: "B-420",
    service: "Full Service",
    family: "Foster Family",
    contactPhone: "(555) 567-8901",
    notes: "Veteran, arrange for flag ceremony",
    status: "confirmed"
  },
  {
    id: 6,
    deceasedName: "Dorothy Hill",
    date: "2025-11-02",
    time: "10:30 AM",
    plotId: "C-517",
    service: "Direct Burial",
    family: "Hill Family",
    contactPhone: "(555) 678-9012",
    notes: "Private family only",
    status: "pending"
  }
];

// Mock work orders
export const mockWorkOrders = [
  {
    id: 1,
    title: "Repair leaning monument at Section B",
    description: "Monument at plot B-308 is leaning significantly after recent storms. Needs to be straightened and base reinforced.",
    type: "repair",
    priority: "high",
    status: "in_progress",
    location: "B-308",
    assignedTo: "Mike Rodriguez",
    createdDate: "2025-10-10",
    dueDate: "2025-10-20",
    completedDate: null,
    estimatedHours: 4,
    actualHours: 2,
    notes: "Waiting on cement to cure before completing"
  },
  {
    id: 2,
    title: "Mow Section C",
    description: "Regular scheduled mowing of Section C. Includes trimming around monuments.",
    type: "maintenance",
    priority: "normal",
    status: "pending",
    location: "Section C",
    assignedTo: "Groundskeeping Team",
    createdDate: "2025-10-15",
    dueDate: "2025-10-17",
    completedDate: null,
    estimatedHours: 3,
    actualHours: null,
    notes: ""
  },
  {
    id: 3,
    title: "URGENT: Fix broken water line",
    description: "Water line burst near Section A entrance. Water pooling, needs immediate attention.",
    type: "repair",
    priority: "urgent",
    status: "in_progress",
    location: "Section A Entrance",
    assignedTo: "John Smith",
    createdDate: "2025-10-16",
    dueDate: "2025-10-16",
    completedDate: null,
    estimatedHours: 2,
    actualHours: 1.5,
    notes: "Called plumber, awaiting parts"
  },
  {
    id: 4,
    title: "Prepare plot D-512 for burial",
    description: "Dig and prepare plot for upcoming burial on 10/22. Ensure proper depth and clean edges.",
    type: "burial_prep",
    priority: "high",
    status: "pending",
    location: "D-512",
    assignedTo: "Mike Rodriguez",
    createdDate: "2025-10-15",
    dueDate: "2025-10-21",
    completedDate: null,
    estimatedHours: 2,
    actualHours: null,
    notes: "Burial scheduled for 10/22 at 11am"
  },
  {
    id: 5,
    title: "Plant seasonal flowers at main entrance",
    description: "Install fall flowers at cemetery entrance. Remove summer plants first.",
    type: "landscaping",
    priority: "normal",
    status: "completed",
    location: "Main Entrance",
    assignedTo: "Groundskeeping Team",
    createdDate: "2025-10-05",
    dueDate: "2025-10-12",
    completedDate: "2025-10-11",
    estimatedHours: 4,
    actualHours: 3.5,
    notes: "Completed ahead of schedule. Looks great!"
  },
  {
    id: 6,
    title: "Trim trees overhanging Section A",
    description: "Several large tree branches hanging low over Section A. Safety concern and blocking sunlight.",
    type: "landscaping",
    priority: "normal",
    status: "pending",
    location: "Section A",
    assignedTo: "Unassigned",
    createdDate: "2025-10-14",
    dueDate: "2025-10-30",
    completedDate: null,
    estimatedHours: 6,
    actualHours: null,
    notes: "May need to hire tree service company"
  },
  {
    id: 7,
    title: "Install new monument at C-420",
    description: "Monument company to install headstone. Coordinate access and verify plot location.",
    type: "monument",
    priority: "normal",
    status: "pending",
    location: "C-420",
    assignedTo: "Office Staff",
    createdDate: "2025-10-12",
    dueDate: "2025-10-19",
    completedDate: null,
    estimatedHours: 1,
    actualHours: null,
    notes: "Monument company arriving Thursday 10am"
  },
  {
    id: 8,
    title: "Clean and power wash restroom facility",
    description: "Weekly cleaning of public restroom. Deep clean and restock supplies.",
    type: "maintenance",
    priority: "normal",
    status: "completed",
    location: "Restroom Building",
    assignedTo: "Maintenance Staff",
    createdDate: "2025-10-13",
    dueDate: "2025-10-14",
    completedDate: "2025-10-14",
    estimatedHours: 2,
    actualHours: 2,
    notes: "All good, restocked paper products"
  }
];

