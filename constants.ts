
import { 
  TicketStatus, TicketPriority, ServiceType, Customer, Ticket, 
  InventoryItem, MaintenanceReport, User, UserRole, ViewMode, 
  Contract, PurchaseOrder, TechnicianPerformance,
  BillingItem, Project, Loan, Waybill, Notification, NotificationType,
  Role, PermissionAction, StaffProfile, PayrollRecord, BonusRecord, EmailMessage, EmailTemplate, AuditLog, AuditSeverity
} from './types';

export const INITIAL_ROLES: Role[] = [
  {
    id: 'role-admin',
    name: 'Administrator',
    description: 'Full system access across all modules.',
    isSystem: true,
    permissions: Object.values(ViewMode).reduce((acc, mode) => ({
      ...acc,
      [mode]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE]
    }), {})
  },
  {
    id: 'role-tech',
    name: 'Technician',
    description: 'Service delivery and field reporting focus.',
    isSystem: true,
    permissions: {
      [ViewMode.DASHBOARD]: [PermissionAction.READ],
      [ViewMode.TICKETS]: [PermissionAction.READ, PermissionAction.UPDATE],
      [ViewMode.MAINTENANCE]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE],
      [ViewMode.INVENTORY]: [PermissionAction.READ],
      [ViewMode.HR]: [PermissionAction.READ],
      [ViewMode.COMMUNICATION]: [PermissionAction.CREATE, PermissionAction.READ]
    }
  },
  {
    id: 'role-acc',
    name: 'Accountant',
    description: 'Financial management and billing.',
    isSystem: true,
    permissions: {
      [ViewMode.DASHBOARD]: [PermissionAction.READ],
      [ViewMode.BILLING]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE, PermissionAction.DELETE],
      [ViewMode.LOANS]: [PermissionAction.READ, PermissionAction.UPDATE],
      [ViewMode.CUSTOMERS]: [PermissionAction.READ],
      [ViewMode.PAYROLL]: [PermissionAction.CREATE, PermissionAction.READ, PermissionAction.UPDATE]
    }
  }
];

export const MOCK_TEMPLATES: EmailTemplate[] = [
  {
    id: 'tmpl-1',
    name: 'Ticket Resolved Acknowledgment',
    category: 'SUPPORT',
    subject: 'Resolved: Ticket #{{ticket_id}} - {{ticket_title}}',
    body: 'Hello {{client_name}},\n\nWe are pleased to inform you that your support ticket regarding "{{ticket_title}}" has been successfully resolved.\n\nResolution Details:\n{{resolution_details}}\n\nIf you have any further questions, please reply to this email.\n\nBest regards,\nNexus Support Team'
  },
  {
    id: 'tmpl-2',
    name: 'Staff Onboarding Invitation',
    category: 'HR',
    subject: 'Welcome to Allweda child safety, {{staff_name}}!',
    body: 'Dear {{staff_name}},\n\nWelcome to the team! We are excited to have you join the {{department}} department as our new {{job_title}}.\n\nYour first day will be {{hire_date}}. Please find your login credentials for the Nexus ERP below:\n\nUsername: {{staff_email}}\nTemporary Password: {{temp_pass}}\n\nPlease reach out to IT for any hardware setup needs.\n\nBest,\nHR Operations'
  },
  {
    id: 'tmpl-3',
    name: 'Password Reset Request',
    category: 'GENERAL',
    subject: 'Action Required: Reset your Nexus Password',
    body: 'Hello {{user_name}},\n\nWe received a request to reset your password for your Nexus ERP account. Click the link below to proceed:\n\n[RESET_LINK_PLACEHOLDER]\n\nIf you did not request this, please contact your administrator immediately.\n\nThank you,\nNexus Security'
  }
];

export const MOCK_AUDIT_LOGS: AuditLog[] = [
  {
    id: 'LOG-001',
    timestamp: '2024-05-21T10:00:00Z',
    userId: 'U-1',
    userName: 'Admin One',
    action: 'ROLE_PERMISSION_UPDATE',
    module: ViewMode.SETTINGS,
    details: 'Updated Technician role permissions for Inventory module.',
    severity: AuditSeverity.MEDIUM
  },
  {
    id: 'LOG-002',
    timestamp: '2024-05-21T11:30:00Z',
    userId: 'U-1',
    userName: 'Admin One',
    action: 'USER_ROLE_CHANGE',
    module: ViewMode.USERS,
    details: 'Changed role of user Musa Tech to Administrator.',
    severity: AuditSeverity.HIGH
  },
  {
    id: 'LOG-003',
    timestamp: '2024-05-22T09:15:00Z',
    userId: 'U-1',
    userName: 'Admin One',
    action: 'EMAIL_TEMPLATE_UPDATE',
    module: ViewMode.SETTINGS,
    details: 'Modified "Staff Onboarding Invitation" email template.',
    severity: AuditSeverity.LOW
  }
];

export const MOCK_CUSTOMERS: Customer[] = [
  { id: '1', name: 'John Doe', email: 'john@techcorp.com', phone: '555-0101', address: '123 Silicon Valley', companyName: 'TechCorp', status: 'ACTIVE' },
  { id: '2', name: 'Jane Smith', email: 'jane@biolabs.com', phone: '555-0102', address: '456 Biotech Ave', companyName: 'BioLabs', status: 'ACTIVE' },
];

export const MOCK_STAFF: StaffProfile[] = [
  { id: 'S-1', userId: 'U-1', department: 'Executive', jobTitle: 'System Architect', hireDate: '2022-01-10', baseSalary: 1200000, bankName: 'Zenith Bank', accountNumber: '1022938481' },
  { id: 'S-2', userId: 'U-2', department: 'Field Operations', jobTitle: 'Senior Technician', hireDate: '2023-05-15', baseSalary: 450000, bankName: 'GTBank', accountNumber: '0129384756' },
];

export const MOCK_PAYROLL: PayrollRecord[] = [
  { id: 'PR-101', staffId: 'S-1', month: 'May', year: 2024, basePay: 1200000, bonusPay: 50000, deductions: 120000, totalPaid: 1130000, status: 'PROCESSED' },
  { id: 'PR-102', staffId: 'S-2', month: 'May', year: 2024, basePay: 450000, bonusPay: 85000, deductions: 45000, totalPaid: 490000, status: 'PROCESSED' },
];

export const MOCK_EMAILS: EmailMessage[] = [
  { id: 'EM-1', from: 'HR Department', to: 'All Staff', subject: 'Public Holiday Announcement', content: 'Please note that the office will be closed on Wednesday for Democracy Day.', timestamp: '2024-05-20T09:00:00Z', type: 'ANNOUNCEMENT', isRead: false },
  { id: 'EM-2', from: 'TechCorp CEO', to: 'Support Desk', subject: 'Service Commendation', content: 'Great work on resolving the server downtime so quickly yesterday!', timestamp: '2024-05-21T14:30:00Z', type: 'EXTERNAL', isRead: true },
];

export const MOCK_TICKETS: Ticket[] = [
  { id: 'T-1001', customerId: '1', title: 'Server Downtime', description: 'Main database server is unresponsive.', status: TicketStatus.IN_PROGRESS, priority: TicketPriority.URGENT, serviceType: ServiceType.ONSITE, assignedTo: 'Alex Chen', createdAt: '2024-05-20T10:00:00Z', updatedAt: '2024-05-20T10:30:00Z', slaDeadline: '2024-05-20T12:00:00Z' },
];

export const MOCK_CONTRACTS: Contract[] = [
  { id: 'AMC-001', customerId: '1', type: 'AMC', startDate: '2024-01-01', endDate: '2024-12-31', value: 2500000, status: 'ACTIVE' },
  { id: 'AMC-002', customerId: '2', type: 'MANAGED_SERVICES', startDate: '2023-06-01', endDate: '2024-06-01', value: 4800000, status: 'RENEWAL_DUE' },
];

export const MOCK_PURCHASE_ORDERS: PurchaseOrder[] = [
  { id: 'PO-501', vendorName: 'Cisco Systems NG', items: ['5x ISR 4331 Router', '20x SFP Modules'], totalAmount: 12500000, status: 'SENT', date: '2024-05-18' },
];

export const MOCK_HR: TechnicianPerformance[] = [
  { userId: 'U-2', ticketsResolved: 142, avgResolutionTime: '4.2h', commissionsEarned: 85000, clockInStatus: 'ON_SITE' },
];

export const MOCK_USERS: User[] = [
  { id: 'U-1', name: 'Admin One', email: 'admin@allweda.ng', roleId: 'role-admin', allowedModules: Object.values(ViewMode) },
  { id: 'U-2', name: 'Musa Tech', email: 'musa@allweda.ng', roleId: 'role-tech', allowedModules: [ViewMode.DASHBOARD, ViewMode.TICKETS, ViewMode.MAINTENANCE, ViewMode.HR] },
];

export const MOCK_INVENTORY: InventoryItem[] = [
  { id: 'I-1', name: 'MacBook Pro 14"', category: 'Laptops', sku: 'LAP-MBP-001', quantity: 12, unitPrice: 1850000, minThreshold: 5, location: 'Lagos Warehouse', status: 'IN_STOCK' },
  { id: 'I-2', name: 'Cisco ISR 4331', category: 'Networking', sku: 'NET-CIS-4331', quantity: 2, unitPrice: 2500000, minThreshold: 3, location: 'Abuja Branch', status: 'IN_STOCK' },
];

export const MOCK_BILLING: BillingItem[] = [
  { id: 'B-1', customerId: '1', number: 'INV-2024-001', type: 'INVOICE', status: 'PAID', amount: 450000, date: '2024-05-10' },
  { id: 'B-2', customerId: '2', number: 'QT-2024-042', type: 'QUOTATION', status: 'SENT', amount: 1250000, date: '2024-05-15' },
];

export const MOCK_PROJECTS: Project[] = [
  { 
    id: 'PRJ-001', 
    name: 'TechCorp Server Upgrade', 
    budget: 5000000, 
    status: 'OPEN', 
    expenses: [
      { id: 'E-1', description: 'Hardware Procurement', amount: 2500000, date: '2024-05-12' },
      { id: 'E-2', description: 'Logistics', amount: 150000, date: '2024-05-13' }
    ] 
  }
];

export const MOCK_LOANS: Loan[] = [
  { id: 'L-001', lender: 'Access Bank', amount: 15000000, interestRate: 14, dateTaken: '2024-01-15', deadline: '2024-12-15', repaid: false },
];

export const MOCK_MAINTENANCE: MaintenanceReport[] = [
  { 
    id: 'M-5001', 
    engineerName: 'Musa Ahmed', 
    details: 'Routine maintenance on TechCorp data center rack 4.', 
    date: '2024-05-19', 
    beforeImages: ['https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=200'], 
    afterImages: ['https://images.unsplash.com/photo-1551703599-6b3e8379aa8c?auto=format&fit=crop&q=80&w=200'],
    clientSignature: 'captured'
  },
];

export const MOCK_WAYBILLS: Waybill[] = [
  { id: 'WB-901', customerId: '1', billingId: 'INV-2024-001', items: ['5x Cisco Routers', '10x Patch Cables'], status: 'SHIPPED', date: '2024-05-20', carrier: 'GIG Logistics' },
];

export const MOCK_NOTIFICATIONS: Notification[] = [
  {
    id: 'N-1',
    type: NotificationType.CRITICAL,
    category: 'Ticketing',
    message: 'URGENT: Server Downtime (T-1001) has breached SLA response time.',
    timestamp: '2 mins ago',
    isRead: false,
    linkTo: ViewMode.TICKETS
  },
  {
    id: 'N-2',
    type: NotificationType.WARNING,
    category: 'Inventory',
    message: 'Low Stock Alert: Cisco ISR 4331 quantity is below threshold (2 left).',
    timestamp: '1 hour ago',
    isRead: false,
    linkTo: ViewMode.INVENTORY
  },
  {
    id: 'N-3',
    type: NotificationType.INFO,
    category: 'Contracts',
    message: 'Managed Services contract for BioLabs expires in 12 days.',
    timestamp: '5 hours ago',
    isRead: true,
    linkTo: ViewMode.CONTRACTS
  },
  {
    id: 'N-4',
    type: NotificationType.SUCCESS,
    category: 'Billing',
    message: 'Payment verified for INV-2024-001 (TechCorp).',
    timestamp: '1 day ago',
    isRead: true,
    linkTo: ViewMode.BILLING
  }
];
