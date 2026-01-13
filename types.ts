
export enum TicketStatus {
  OPEN = 'OPEN',
  IN_PROGRESS = 'IN_PROGRESS',
  PENDING = 'PENDING',
  RESOLVED = 'RESOLVED',
  CLOSED = 'CLOSED'
}

export enum TicketPriority {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH',
  URGENT = 'URGENT'
}

export enum ServiceType {
  REMOTE = 'REMOTE',
  ONSITE = 'ONSITE'
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  companyName: string;
  status: 'ACTIVE' | 'INACTIVE';
}

export interface Ticket {
  id: string;
  customerId: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  serviceType: ServiceType;
  assignedTo: string;
  createdAt: string;
  updatedAt: string;
  slaDeadline?: string;
}

export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  sku: string;
  quantity: number;
  unitPrice: number;
  minThreshold: number;
  location: string;
  status: 'IN_STOCK' | 'DEPLOYED' | 'REPAIR';
}

export interface MaintenanceReport {
  id: string;
  engineerName: string;
  details: string;
  date: string;
  beforeImages: string[];
  afterImages: string[];
  clientSignature?: string;
  location?: { lat: number; lng: number };
}

export interface Contract {
  id: string;
  customerId: string;
  type: 'AMC' | 'MANAGED_SERVICES' | 'LICENSE';
  startDate: string;
  endDate: string;
  value: number;
  status: 'ACTIVE' | 'EXPIRED' | 'RENEWAL_DUE';
}

export interface PurchaseOrder {
  id: string;
  vendorName: string;
  items: string[];
  totalAmount: number;
  status: 'DRAFT' | 'SENT' | 'RECEIVED';
  date: string;
}

export interface TechnicianPerformance {
  userId: string;
  ticketsResolved: number;
  avgResolutionTime: string;
  commissionsEarned: number;
  clockInStatus: 'ON_SITE' | 'OFFLINE';
}

export interface StaffProfile {
  id: string;
  userId: string;
  department: string;
  jobTitle: string;
  hireDate: string;
  baseSalary: number;
  bankName: string;
  accountNumber: string;
}

export interface PayrollRecord {
  id: string;
  staffId: string;
  month: string;
  year: number;
  basePay: number;
  bonusPay: number;
  deductions: number;
  totalPaid: number;
  status: 'PROCESSED' | 'PENDING' | 'FAILED';
}

export interface BonusRecord {
  id: string;
  staffId: string;
  amount: number;
  reason: string;
  date: string;
}

export interface EmailMessage {
  id: string;
  from: string;
  to: string;
  subject: string;
  content: string;
  timestamp: string;
  type: 'INTERNAL' | 'EXTERNAL' | 'ANNOUNCEMENT';
  isRead: boolean;
}

export interface EmailTemplate {
  id: string;
  name: string;
  subject: string;
  body: string;
  category: 'SUPPORT' | 'HR' | 'GENERAL';
}

export interface BillingItem {
  id: string;
  customerId: string;
  number: string;
  type: 'INVOICE' | 'QUOTATION';
  status: 'PAID' | 'SENT' | 'DRAFT' | 'PENDING';
  amount: number;
  date: string;
  poNumber?: string;
}

export interface ProjectExpense {
  id: string;
  description: string;
  amount: number;
  date: string;
}

export interface Project {
  id: string;
  name: string;
  budget: number;
  status: 'OPEN' | 'ARCHIVED';
  expenses: ProjectExpense[];
}

export interface Loan {
  id: string;
  lender: string;
  amount: number;
  interestRate: number;
  dateTaken: string;
  deadline: string;
  repaid: boolean;
}

export interface Waybill {
  id: string;
  customerId: string;
  billingId: string;
  items: string[];
  status: 'PENDING' | 'SHIPPED' | 'DELIVERED';
  date: string;
  carrier: string;
}

export enum NotificationType {
  INFO = 'INFO',
  WARNING = 'WARNING',
  CRITICAL = 'CRITICAL',
  SUCCESS = 'SUCCESS'
}

export interface Notification {
  id: string;
  type: NotificationType;
  category: string;
  message: string;
  timestamp: string;
  isRead: boolean;
  linkTo?: ViewMode;
}

export enum UserRole {
  ADMIN = 'ADMIN',
  TECHNICIAN = 'TECHNICIAN',
  ACCOUNTANT = 'ACCOUNTANT',
  MANAGER = 'MANAGER',
  CLIENT = 'CLIENT'
}

export enum PermissionAction {
  CREATE = 'CREATE',
  READ = 'READ',
  UPDATE = 'UPDATE',
  DELETE = 'DELETE'
}

export interface Role {
  id: string;
  name: string;
  description: string;
  permissions: Partial<Record<ViewMode, PermissionAction[]>>;
  isSystem?: boolean;
}

export enum AuditSeverity {
  LOW = 'LOW',
  MEDIUM = 'MEDIUM',
  HIGH = 'HIGH'
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  action: string;
  module: ViewMode | string;
  details: string;
  severity: AuditSeverity;
}

export enum ViewMode {
  DASHBOARD = 'DASHBOARD',
  TICKETS = 'TICKETS',
  CUSTOMERS = 'CUSTOMERS',
  INVENTORY = 'INVENTORY',
  PROJECTS = 'PROJECTS',
  MAINTENANCE = 'MAINTENANCE',
  LOANS = 'LOANS',
  BILLING = 'BILLING',
  WAYBILL = 'WAYBILL',
  USERS = 'USERS',
  SETTINGS = 'SETTINGS',
  AI_CONSULTANT = 'AI_CONSULTANT',
  CONTRACTS = 'CONTRACTS',
  PROCUREMENT = 'PROCUREMENT',
  HR = 'HR',
  CLIENT_PORTAL = 'CLIENT_PORTAL',
  STAFF = 'STAFF',
  PAYROLL = 'PAYROLL',
  COMMUNICATION = 'COMMUNICATION'
}

export interface User {
  id: string;
  name: string;
  email: string;
  roleId: string;
  allowedModules: ViewMode[];
}
