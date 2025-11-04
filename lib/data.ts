export interface Column {
  key: string
  label: string
  visible: boolean
  sortable: boolean
}

export const defaultColumns: Column[] = [
  { key: "name", label: "Name", visible: true, sortable: true },
  { key: "email", label: "Email", visible: true, sortable: true },
  { key: "age", label: "Age", visible: true, sortable: true },
  { key: "role", label: "Role", visible: true, sortable: true },
]

export const sampleData = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice@example.com",
    age: 28,
    role: "Admin",
    status: "Active",
    joinDate: "2023-01-15",
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob@example.com",
    age: 34,
    role: "User",
    status: "Active",
    joinDate: "2023-02-20",
  },
  {
    id: 3,
    name: "Carol White",
    email: "carol@example.com",
    age: 31,
    role: "Editor",
    status: "Pending",
    joinDate: "2023-03-10",
  },
  {
    id: 4,
    name: "David Brown",
    email: "david@example.com",
    age: 27,
    role: "User",
    status: "Active",
    joinDate: "2023-04-05",
  },
  {
    id: 5,
    name: "Eve Davis",
    email: "eve@example.com",
    age: 29,
    role: "Moderator",
    status: "Rejected",
    joinDate: "2023-05-12",
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank@example.com",
    age: 35,
    role: "Admin",
    status: "Active",
    joinDate: "2023-06-08",
  },
  {
    id: 7,
    name: "Grace Wilson",
    email: "grace@example.com",
    age: 26,
    role: "User",
    status: "Active",
    joinDate: "2023-07-22",
  },
  {
    id: 8,
    name: "Henry Taylor",
    email: "henry@example.com",
    age: 32,
    role: "Editor",
    status: "Draft",
    joinDate: "2023-08-14",
  },
  {
    id: 9,
    name: "Ivy Anderson",
    email: "ivy@example.com",
    age: 30,
    role: "User",
    status: "Active",
    joinDate: "2023-09-03",
  },
  {
    id: 10,
    name: "Jack Thomas",
    email: "jack@example.com",
    age: 28,
    role: "User",
    status: "Active",
    joinDate: "2023-10-18",
  },
  {
    id: 11,
    name: "Karen Lee",
    email: "karen@example.com",
    age: 33,
    role: "Admin",
    status: "Active",
    joinDate: "2023-11-25",
  },
  {
    id: 12,
    name: "Leo Martinez",
    email: "leo@example.com",
    age: 29,
    role: "Editor",
    status: "Pending",
    joinDate: "2023-12-01",
  },
]
