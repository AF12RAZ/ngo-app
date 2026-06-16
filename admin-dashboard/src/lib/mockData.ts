export type NgoKey = 'IHRPC' | 'NCR_ACB' | 'ACBI' | 'MNHO' | 'FCT';

export interface Ngo {
  key: NgoKey;
  shortName: string;
  fullName: string;
  tagline: string;
  founded: string;
  registration: string;
  members: number;
  activeForm: string | null;
  formVersion: string;
  formUploadedAt: string;
  upi: string;
  bank: string;
  accentClass: string;
  description: string;
}

export const ngos: Ngo[] = [
  {
    key: 'IHRPC',
    shortName: 'IHRPC',
    fullName: 'International Human Rights Protection Commission',
    tagline: 'Serve to save humanity',
    founded: '2021',
    registration: '140/2021',
    members: 1284,
    activeForm: 'UPDATED IHRPC APPLICATION FORM.pdf',
    formVersion: 'v3.2',
    formUploadedAt: '2026-04-20',
    upi: 'ihrpc@axisbank',
    bank: 'Axis Bank • 922020005067885',
    accentClass: 'ngo-ihrpc',
    description:
      'A non-governmental organization protecting human rights in India and globally through legal aid, advocacy and awareness.',
  },
  {
    key: 'NCR_ACB',
    shortName: 'NCR & ACB',
    fullName: 'National Consumer Rights & Anti Crime Bureau',
    tagline: 'Voice of the voiceless',
    founded: '2020',
    registration: '7/2021',
    members: 962,
    activeForm: 'UPDATED NCRACB application form.pdf',
    formVersion: 'v2.8',
    formUploadedAt: '2026-04-12',
    upi: '42163477598@sbi',
    bank: 'SBI',
    accentClass: 'ngo-ncr',
    description:
      'Protecting consumer, human, animal and environmental rights through legal aid and advocacy.',
  },
  {
    key: 'ACBI',
    shortName: 'ACBI',
    fullName: 'Anti Crime Bureau Of India',
    tagline: 'Justice for every common man',
    founded: '2022',
    registration: '30/2023',
    members: 731,
    activeForm: 'UPDATED ACBI application form.pdf',
    formVersion: 'v2.1',
    formUploadedAt: '2026-04-25',
    upi: '42185170999@sbi',
    bank: 'SBI',
    accentClass: 'ngo-acb',
    description:
      'Promoting human, consumer, animal and environmental rights with legal support and awareness drives.',
  },
  {
    key: 'MNHO',
    shortName: 'MNHO',
    fullName: 'My Nation Humanity Organization',
    tagline: 'Compassion. Equality. Justice.',
    founded: '2019',
    registration: '—',
    members: 528,
    activeForm: null,
    formVersion: '—',
    formUploadedAt: '—',
    upi: 'mnho1995@sbi',
    bank: 'SBI',
    accentClass: 'ngo-mnho',
    description:
      'Improving lives of underprivileged communities through education, healthcare and community development.',
  },
  {
    key: 'FCT',
    shortName: 'FCT',
    fullName: 'Friends Charitable Trust',
    tagline: 'Support for society',
    founded: '2018',
    registration: '—',
    members: 412,
    activeForm: null,
    formVersion: '—',
    formUploadedAt: '—',
    upi: '42162008898@sbi',
    bank: 'SBI',
    accentClass: 'ngo-fct',
    description:
      'Social welfare initiative working in education, healthcare, social justice and emergency support.',
  },
];

export const states = [
  'Andhra Pradesh',
  'Telangana',
  'Karnataka',
  'Tamil Nadu',
  'Maharashtra',
  'Delhi',
  'Uttar Pradesh',
  'West Bengal',
  'Gujarat',
  'Rajasthan',
  'Bihar',
  'Odisha',
  'Goa',
];

export interface Member {
  id: string;
  name: string;
  phone: string;
  ngo: NgoKey[];
  state: string;
  district: string;
  joinedAt: string;
  status: 'active' | 'pending' | 'rejected' | 'suspended';
  email: string;
}

export const members: Member[] = [
  { id: 'M-1024', name: 'Arjun Mehta', phone: '+91 98765 43210', ngo: ['IHRPC'], state: 'Telangana', district: 'Hyderabad', joinedAt: '2026-03-12', status: 'active', email: 'arjun@example.com' },
  { id: 'M-1025', name: 'Priya Sharma', phone: '+91 91234 56780', ngo: ['NCR_ACB', 'ACBI'], state: 'Delhi', district: 'New Delhi', joinedAt: '2026-03-15', status: 'active', email: 'priya@example.com' },
  { id: 'M-1026', name: 'Rohit Kumar', phone: '+91 99887 76655', ngo: ['ACBI'], state: 'Karnataka', district: 'Bengaluru', joinedAt: '2026-04-01', status: 'pending', email: 'rohit@example.com' },
  { id: 'M-1027', name: 'Sneha Reddy', phone: '+91 90909 80808', ngo: ['IHRPC', 'MNHO'], state: 'Andhra Pradesh', district: 'Vijayawada', joinedAt: '2026-04-08', status: 'active', email: 'sneha@example.com' },
  { id: 'M-1028', name: 'Vikram Singh', phone: '+91 88990 11223', ngo: ['FCT'], state: 'Maharashtra', district: 'Mumbai', joinedAt: '2026-04-12', status: 'pending', email: 'vikram@example.com' },
  { id: 'M-1029', name: 'Anita Desai', phone: '+91 77665 54433', ngo: ['MNHO'], state: 'Gujarat', district: 'Ahmedabad', joinedAt: '2026-04-14', status: 'active', email: 'anita@example.com' },
  { id: 'M-1030', name: 'Karthik Iyer', phone: '+91 99123 44556', ngo: ['IHRPC'], state: 'Tamil Nadu', district: 'Chennai', joinedAt: '2026-04-20', status: 'active', email: 'karthik@example.com' },
  { id: 'M-1031', name: 'Meera Joshi', phone: '+91 95678 12345', ngo: ['NCR_ACB'], state: 'Rajasthan', district: 'Jaipur', joinedAt: '2026-04-22', status: 'rejected', email: 'meera@example.com' },
  { id: 'M-1032', name: 'Sandeep Rao', phone: '+91 87654 32109', ngo: ['ACBI', 'IHRPC'], state: 'Odisha', district: 'Bhubaneswar', joinedAt: '2026-04-24', status: 'pending', email: 'sandeep@example.com' },
  { id: 'M-1033', name: 'Divya Pillai', phone: '+91 91111 22334', ngo: ['MNHO', 'FCT'], state: 'West Bengal', district: 'Kolkata', joinedAt: '2026-04-26', status: 'active', email: 'divya@example.com' },
  { id: 'M-1034', name: 'Rahul Verma', phone: '+91 93333 44556', ngo: ['IHRPC'], state: 'Bihar', district: 'Patna', joinedAt: '2026-04-28', status: 'pending', email: 'rahul@example.com' },
  { id: 'M-1035', name: 'Lakshmi Nair', phone: '+91 92222 33445', ngo: ['ACBI'], state: 'Karnataka', district: 'Mysuru', joinedAt: '2026-04-30', status: 'active', email: 'lakshmi@example.com' },
];

export interface Application {
  id: string;
  memberId: string;
  memberName: string;
  ngo: NgoKey;
  amount: number;
  txnId: string;
  submittedAt: string;
  status: 'submitted' | 'payment_done' | 'approved' | 'rejected';
  proofUrl: string;
}

export const applications: Application[] = [
  { id: 'A-2099', memberId: 'M-1026', memberName: 'Rohit Kumar', ngo: 'ACBI', amount: 1500, txnId: 'UPI-7765432109', submittedAt: '2026-04-30', status: 'payment_done', proofUrl: '/proofs/rohit.jpg' },
  { id: 'A-2100', memberId: 'M-1028', memberName: 'Vikram Singh', ngo: 'FCT', amount: 1000, txnId: 'UPI-9988776655', submittedAt: '2026-04-29', status: 'payment_done', proofUrl: '/proofs/vikram.jpg' },
  { id: 'A-2101', memberId: 'M-1032', memberName: 'Sandeep Rao', ngo: 'IHRPC', amount: 2000, txnId: 'UPI-1122334455', submittedAt: '2026-04-28', status: 'submitted', proofUrl: '/proofs/sandeep.jpg' },
  { id: 'A-2102', memberId: 'M-1034', memberName: 'Rahul Verma', ngo: 'IHRPC', amount: 2000, txnId: 'UPI-2233445566', submittedAt: '2026-04-27', status: 'payment_done', proofUrl: '/proofs/rahul.jpg' },
  { id: 'A-2103', memberId: 'M-1031', memberName: 'Meera Joshi', ngo: 'NCR_ACB', amount: 1500, txnId: 'UPI-3344556677', submittedAt: '2026-04-26', status: 'rejected', proofUrl: '/proofs/meera.jpg' },
];

export interface Activity {
  id: string;
  ngo: NgoKey;
  title: string;
  date: string;
  state: string;
  district: string;
  status: 'upcoming' | 'ongoing' | 'completed';
  description: string;
  createdBy: string;
  photos: number;
}

export const activities: Activity[] = [
  { id: 'AC-501', ngo: 'IHRPC', title: 'Human Rights Awareness Drive', date: '2026-05-08', state: 'Telangana', district: 'Hyderabad', status: 'upcoming', description: 'Public awareness program with legal experts.', createdBy: 'Arjun Mehta', photos: 0 },
  { id: 'AC-502', ngo: 'ACBI', title: 'Anti Crime Workshop', date: '2026-05-04', state: 'Karnataka', district: 'Bengaluru', status: 'ongoing', description: 'Two-day workshop on crime prevention.', createdBy: 'Lakshmi Nair', photos: 12 },
  { id: 'AC-503', ngo: 'NCR_ACB', title: 'Consumer Rights Camp', date: '2026-05-02', state: 'Delhi', district: 'New Delhi', status: 'ongoing', description: 'Free legal consultation for consumers.', createdBy: 'Priya Sharma', photos: 8 },
  { id: 'AC-504', ngo: 'MNHO', title: 'Free Medical Camp', date: '2026-04-28', state: 'Andhra Pradesh', district: 'Vijayawada', status: 'completed', description: 'Health checkups and free medicines.', createdBy: 'Sneha Reddy', photos: 24 },
  { id: 'AC-505', ngo: 'FCT', title: 'Blood Donation Drive', date: '2026-04-25', state: 'Maharashtra', district: 'Mumbai', status: 'completed', description: 'Voluntary blood donation campaign.', createdBy: 'Vikram Singh', photos: 18 },
  { id: 'AC-506', ngo: 'IHRPC', title: 'Women Empowerment Seminar', date: '2026-05-12', state: 'Tamil Nadu', district: 'Chennai', status: 'upcoming', description: 'Skill development and rights education.', createdBy: 'Karthik Iyer', photos: 0 },
];

export interface Case {
  id: string;
  ngo: NgoKey;
  title: string;
  status: 'open' | 'in_progress' | 'closed';
  state: string;
  district: string;
  openedAt: string;
  summary: string;
  priority: 'low' | 'medium' | 'high';
}

export const cases: Case[] = [
  { id: 'C-301', ngo: 'IHRPC', title: 'Bonded labor rescue — Hyderabad', status: 'in_progress', state: 'Telangana', district: 'Hyderabad', openedAt: '2026-03-22', summary: 'Coordinated rescue operation in progress with local authorities.', priority: 'high' },
  { id: 'C-302', ngo: 'NCR_ACB', title: 'Online fraud complaint cluster', status: 'open', state: 'Delhi', district: 'New Delhi', openedAt: '2026-04-02', summary: '14 victims filed similar complaints. Investigation begun.', priority: 'high' },
  { id: 'C-303', ngo: 'ACBI', title: 'Workplace harassment case', status: 'in_progress', state: 'Karnataka', district: 'Bengaluru', openedAt: '2026-04-08', summary: 'Legal counsel assigned. Statements recorded.', priority: 'medium' },
  { id: 'C-304', ngo: 'MNHO', title: 'School dropout intervention', status: 'closed', state: 'Andhra Pradesh', district: 'Vijayawada', openedAt: '2026-02-15', summary: 'Students re-enrolled with scholarship support.', priority: 'low' },
  { id: 'C-305', ngo: 'FCT', title: 'Disaster relief coordination', status: 'open', state: 'Odisha', district: 'Bhubaneswar', openedAt: '2026-04-29', summary: 'Initial damage assessment underway.', priority: 'high' },
];

export interface LocationAdmin {
  id: string;
  name: string;
  phone: string;
  ngo: NgoKey;
  state: string;
  district: string;
  assignedAt: string;
}

export const locationAdmins: LocationAdmin[] = [
  { id: 'LA-01', name: 'Arjun Mehta', phone: '+91 98765 43210', ngo: 'IHRPC', state: 'Telangana', district: 'Hyderabad', assignedAt: '2026-03-15' },
  { id: 'LA-02', name: 'Priya Sharma', phone: '+91 91234 56780', ngo: 'NCR_ACB', state: 'Delhi', district: 'New Delhi', assignedAt: '2026-03-20' },
  { id: 'LA-03', name: 'Lakshmi Nair', phone: '+91 92222 33445', ngo: 'ACBI', state: 'Karnataka', district: 'Bengaluru', assignedAt: '2026-04-05' },
  { id: 'LA-04', name: 'Sneha Reddy', phone: '+91 90909 80808', ngo: 'MNHO', state: 'Andhra Pradesh', district: 'Vijayawada', assignedAt: '2026-04-10' },
];

export interface NotificationItem {
  id: string;
  title: string;
  body: string;
  audience: string;
  sentAt: string;
  status: 'sent' | 'scheduled' | 'draft';
}

export const notifications: NotificationItem[] = [
  { id: 'N-90', title: 'May meet-up scheduled', body: 'Hyderabad chapter monthly meet-up on May 15.', audience: 'IHRPC • Telangana', sentAt: '2026-05-01', status: 'sent' },
  { id: 'N-91', title: 'Blood donation drive', body: 'Volunteers needed in Mumbai on May 18.', audience: 'FCT • Maharashtra', sentAt: '2026-05-02', status: 'sent' },
  { id: 'N-92', title: 'Annual general meeting', body: 'AGM details for all members.', audience: 'All members', sentAt: '2026-05-10', status: 'scheduled' },
];

/* Charts: members by NGO */
export const membersByNgo = ngos.map((n) => ({ name: n.shortName, members: n.members }));

/* Charts: monthly approvals trend */
export const approvalsTrend = [
  { month: 'Dec', approvals: 38 },
  { month: 'Jan', approvals: 52 },
  { month: 'Feb', approvals: 68 },
  { month: 'Mar', approvals: 91 },
  { month: 'Apr', approvals: 124 },
  { month: 'May', approvals: 47 },
];

/* Recent activity feed for dashboard */
export const feed = [
  { id: 1, type: 'approval', text: 'Approved IHRPC membership for Arjun Mehta', at: '2 min ago', ngo: 'IHRPC' as NgoKey },
  { id: 2, type: 'activity', text: 'Anti Crime Workshop started in Bengaluru', at: '38 min ago', ngo: 'ACBI' as NgoKey },
  { id: 3, type: 'case', text: 'New case opened — Disaster relief Odisha', at: '1 hour ago', ngo: 'FCT' as NgoKey },
  { id: 4, type: 'application', text: '4 new applications pending review', at: '2 hours ago', ngo: 'NCR_ACB' as NgoKey },
  { id: 5, type: 'admin', text: 'Lakshmi Nair assigned as location admin (Bengaluru)', at: '5 hours ago', ngo: 'ACBI' as NgoKey },
];

/* Helpers */
export function ngoMeta(key: NgoKey): Ngo {
  return ngos.find((n) => n.key === key)!;
}

export function ngoBadgeClass(key: NgoKey): string {
  switch (key) {
    case 'IHRPC': return 'badge-blue';
    case 'NCR_ACB': return 'badge-green';
    case 'ACBI': return 'badge-amber';
    case 'MNHO': return 'badge-teal';
    case 'FCT': return 'badge-red';
    default: return 'badge-blue';
  }
}
