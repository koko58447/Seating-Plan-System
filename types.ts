

export interface Event {
  id: string;
  name: string;
  date: string;
  location: string;
  status: 'Upcoming' | 'Past' | 'Cancelled';
}

export interface Information {
    id: string;
    title: string;
    content: string;
    category: string;
    lastUpdated: string;
}

export interface Rank {
  id: string;
  name: string;
  seniority: number;
}

export interface Category {
  id: string;
  name: string;
}

export interface Department {
  id: string;
  name: string;
  seniority: number;
}

export interface Account {
  id: string;
  name: string;
  email: string;
  status: 'Active' | 'Inactive';
  permissions: string[];
}

export interface Guest {
  id: string;
  name: string;
  rankId: string;
  departmentId: string;
  categoryId: string;
  phone: string;
  address: string;
  registeredDate: string;
}