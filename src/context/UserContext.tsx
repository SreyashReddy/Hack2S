import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Priority = 'High' | 'Medium' | 'Low';
export type ReminderOption = 'None' | '1 Hour Before' | '1 Day Before' | '1 Week Before';

export interface Service {
  id: number;
  name: string;
  price: number;
  status: string;
  renewal: string;
  details: string;
  type: 'internet' | 'mobile' | 'tv' | 'bundle';
  color: string;
}

export interface Notification {
  id: number;
  title: string;
  desc: string;
  time: string;
  type: string;
  category: string;
  read: boolean;
}

export interface Ticket {
  id: number;
  name: string;
  issue: string;
  status: string;
  time: string;
  priority: Priority;
}

export interface Task {
  id: number;
  title: string;
  dueDate: string;
  dueTime?: string;
  priority: Priority;
  reminder: ReminderOption;
  completed: boolean;
}

export interface Invoice {
  id: number;
  date: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Failed';
  description: string;
}

export interface PaymentMethod {
  id: number;
  type: 'visa' | 'mastercard' | 'amex' | 'bank';
  last4: string;
  expiry: string;
  isDefault: boolean;
}

interface User {
  name: string;
  email: string;
  phone: string;
  avatar: string;
  tier: string;
  displayName?: string;
}

interface UserContextType {
  user: User;
  updateUser: (data: Partial<User>) => void;
  services: Service[];
  addService: (service: Omit<Service, 'id'>) => void;
  deleteService: (id: number) => void;
  updateService: (id: number, updates: Partial<Service>) => void;
  notifications: Notification[];
  markAllNotificationsRead: () => void;
  deleteNotification: (id: number) => void;
  loadMoreNotifications: () => Promise<boolean>;
  tickets: Ticket[];
  updateTicket: (id: number, updates: Partial<Ticket>) => void;
  points: number;
  redeemPoints: (cost: number) => boolean;
  tasks: Task[];
  addTask: (title: string, dueDate: string, priority: Priority, reminder: ReminderOption, dueTime?: string) => void;
  toggleTask: (id: number) => void;
  deleteTask: (id: number) => void;
  invoices: Invoice[];
  paymentMethods: PaymentMethod[];
  addPaymentMethod: (method: Omit<PaymentMethod, 'id'>) => void;
  removePaymentMethod: (id: number) => void;
  setDefaultPaymentMethod: (id: number) => void;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

const initialUser: User = {
  name: "Leo Stephen",
  email: "leo.stephen@example.com",
  phone: "+91 98765 43210",
  avatar: "https://lh3.googleusercontent.com/aida-public/AB6AXuBG79os8Yf_CjjpkdhfP7qywxtCXn8TL3pmTgtsEDl-v3Lcz6P7Dg-TDYjIH689R_VzC2hjLoTLi8bYYJwXgZ_hjv1UdhZdEfYqeT_4Rq_ZCD5K6FMHRGX3XQQaCRBBMN6N_3-Cjv4aSPZYwgQ-EAhvkV86w1-nGRHuLn8M8ONqZ7A7loKmxpbEd3hRHr68M_dqQ8TwGwjRU_40dc5Mu7wIi9LuDLbPRju46JYJCCPtNxXeNA_CqZm5feqgBWlRCLqaTS2mzrruQnTH",
  tier: "Premium Member"
};

const initialServices: Service[] = [
  { id: 1, name: "Gigabit Home Internet", price: 899, status: "Active", renewal: "Oct 18", details: "Speed: 1 Gbps", type: "internet", color: "bg-primary" },
  { id: 2, name: "Mobile Unlimited", price: 599, status: "Active", renewal: "Oct 25", details: "Data: Unlimited 5G", type: "mobile", color: "bg-purple-500" }
];

const initialNotifications: Notification[] = [
  { id: 1, title: "Bill Due Soon", desc: "Your October bill of ₹1,498 is due in 3 days.", time: "2h ago", type: "warning", category: "Billing", read: false },
  { id: 2, title: "Service Upgrade Available", desc: "A faster plan is now available in your area.", time: "1d ago", type: "tips_and_updates", category: "Concierge Suggestions", read: false },
  { id: 3, title: "Payment Successful", desc: "Your September bill was paid successfully.", time: "5d ago", type: "check_circle", category: "Billing", read: true },
  { id: 4, title: "Router Firmware Updated", desc: "Your router has been automatically updated.", time: "1w ago", type: "build", category: "System", read: true }
];

const initialTickets: Ticket[] = [
  { id: 884, name: "Leo Stephen", issue: "Billing dispute - Charged twice for October", status: "Open", time: "2h ago", priority: "High" },
  { id: 885, name: "Harvey Specter", issue: "Slow internet speed in evenings", status: "Pending", time: "4h ago", priority: "Medium" },
  { id: 886, name: "Rachel Zane", issue: "Need help setting up parental controls", status: "Open", time: "1d ago", priority: "Low" }
];

const initialTasks: Task[] = [
  { id: 1, title: "Pay internet bill", dueDate: "2024-01-15", priority: "High", reminder: "1 Day Before", completed: false },
  { id: 2, title: "Call support about speed issues", dueDate: "2024-01-20", dueTime: "14:00", priority: "Medium", reminder: "1 Hour Before", completed: false }
];

const initialInvoices: Invoice[] = [
  { id: 1, date: "2023-10-01", amount: 1498, status: "Paid", description: "October 2023 - Gigabit Internet + Mobile" },
  { id: 2, date: "2023-09-01", amount: 1498, status: "Paid", description: "September 2023 - Gigabit Internet + Mobile" },
  { id: 3, date: "2023-08-01", amount: 1498, status: "Paid", description: "August 2023 - Gigabit Internet + Mobile" },
  { id: 4, date: "2023-11-01", amount: 1498, status: "Pending", description: "November 2023 - Gigabit Internet + Mobile" }
];

const initialPaymentMethods: PaymentMethod[] = [
  { id: 1, type: 'visa', last4: '4242', expiry: '12/25', isDefault: true },
  { id: 2, type: 'mastercard', last4: '8832', expiry: '06/24', isDefault: false }
];

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User>(initialUser);
  const [services, setServices] = useState<Service[]>(initialServices);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [tickets, setTickets] = useState<Ticket[]>(initialTickets);
  const [points, setPoints] = useState(1250);
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [invoices] = useState<Invoice[]>(initialInvoices);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>(initialPaymentMethods);

  const updateUser = (data: Partial<User>) => {
    setUser(prev => ({ ...prev, ...data }));
  };

  const addService = (service: Omit<Service, 'id'>) => {
    const newService = { ...service, id: Date.now() };
    setServices(prev => [...prev, newService]);
  };

  const deleteService = (id: number) => {
    setServices(prev => prev.filter(s => s.id !== id));
  };

  const updateService = (id: number, updates: Partial<Service>) => {
    setServices(prev => prev.map(s => s.id === id ? { ...s, ...updates } : s));
  };

  const markAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const deleteNotification = (id: number) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const loadMoreNotifications = async (): Promise<boolean> => {
    await new Promise(resolve => setTimeout(resolve, 1000));
    const oldNotifications: Notification[] = [
      { id: 100, title: "Old Notification", desc: "This is an older notification", time: "2w ago", type: "info", category: "System", read: true }
    ];
    setNotifications(prev => [...prev, ...oldNotifications]);
    return false;
  };

  const updateTicket = (id: number, updates: Partial<Ticket>) => {
    setTickets(prev => prev.map(t => t.id === id ? { ...t, ...updates } : t));
  };

  const redeemPoints = (cost: number): boolean => {
    if (points >= cost) {
      setPoints(prev => prev - cost);
      return true;
    }
    return false;
  };

  const addTask = (title: string, dueDate: string, priority: Priority, reminder: ReminderOption, dueTime?: string) => {
    const newTask: Task = {
      id: Date.now(),
      title,
      dueDate,
      dueTime,
      priority,
      reminder,
      completed: false
    };
    setTasks(prev => [...prev, newTask]);
  };

  const toggleTask = (id: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  };

  const deleteTask = (id: number) => {
    setTasks(prev => prev.filter(t => t.id !== id));
  };

  const addPaymentMethod = (method: Omit<PaymentMethod, 'id'>) => {
    const newMethod = { ...method, id: Date.now() };
    setPaymentMethods(prev => [...prev, newMethod]);
  };

  const removePaymentMethod = (id: number) => {
    setPaymentMethods(prev => prev.filter(m => m.id !== id));
  };

  const setDefaultPaymentMethod = (id: number) => {
    setPaymentMethods(prev => prev.map(m => ({ ...m, isDefault: m.id === id })));
  };

  return (
    <UserContext.Provider value={{
      user,
      updateUser,
      services,
      addService,
      deleteService,
      updateService,
      notifications,
      markAllNotificationsRead,
      deleteNotification,
      loadMoreNotifications,
      tickets,
      updateTicket,
      points,
      redeemPoints,
      tasks,
      addTask,
      toggleTask,
      deleteTask,
      invoices,
      paymentMethods,
      addPaymentMethod,
      removePaymentMethod,
      setDefaultPaymentMethod
    }}>
      {children}
    </UserContext.Provider>
  );
};

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error('useUser must be used within a UserProvider');
  }
  return context;
};
