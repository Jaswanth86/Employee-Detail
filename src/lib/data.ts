import type { Organisation, User, Employee, Team, Log, EmployeeTeam } from './definitions';

export const organisations: Organisation[] = [
  { id: 'org_1', name: 'Innovate Inc.', createdAt: new Date().toISOString() },
];

export const users: User[] = [
  {
    id: 'user_1',
    organisationId: 'org_1',
    name: 'Alex Johnson',
    email: 'alex.j@innovate.com',
    passwordHash: 'hashed_password',
    createdAt: new Date().toISOString(),
    avatarUrl: 'https://picsum.photos/seed/user1/40/40',
  },
];

export const employees: Employee[] = [
  {
    id: 'emp_1',
    organisationId: 'org_1',
    firstName: 'Samantha',
    lastName: 'Carter',
    email: 's.carter@innovate.com',
    phone: '555-0101',
    createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
    teamIds: ['team_1', 'team_3'],
  },
  {
    id: 'emp_2',
    organisationId: 'org_1',
    firstName: 'Jack',
    lastName: "O'Neill",
    email: 'j.oneill@innovate.com',
    phone: '555-0102',
    createdAt: new Date(Date.now() - 15 * 24 * 60 * 60 * 1000).toISOString(),
    teamIds: ['team_1'],
  },
  {
    id: 'emp_3',
    organisationId: 'org_1',
    firstName: 'Daniel',
    lastName: 'Jackson',
    email: 'd.jackson@innovate.com',
    phone: '555-0103',
    createdAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
    teamIds: ['team_2'],
  },
  {
    id: 'emp_4',
    organisationId: 'org_1',
    firstName: 'Teal\'c',
    lastName: '',
    email: 'tealc@innovate.com',
    phone: '555-0104',
    createdAt: new Date(Date.now() - 20 * 24 * 60 * 60 * 1000).toISOString(),
    teamIds: ['team_1', 'team_4'],
  },
  {
    id: 'emp_5',
    organisationId: 'org_1',
    firstName: 'Janet',
    lastName: 'Fraiser',
    email: 'j.fraiser@innovate.com',
    phone: '555-0105',
    createdAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    teamIds: ['team_3'],
  },
];

export const teams: Team[] = [
  {
    id: 'team_1',
    organisationId: 'org_1',
    name: 'Engineering',
    description: 'Core product development and engineering team.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'team_2',
    organisationId: 'org_1',
    name: 'Product & Design',
    description: 'Responsible for product vision and user experience.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'team_3',
    organisationId: 'org_1',
    name: 'Marketing',
    description: 'Go-to-market and brand awareness.',
    createdAt: new Date().toISOString(),
  },
  {
    id: 'team_4',
    organisationId: 'org_1',
    name: 'Platform Security',
    description: 'Internal and external security.',
    createdAt: new Date().toISOString(),
  },
];

export const employeeTeams: EmployeeTeam[] = [
  { id: 'et_1', employeeId: 'emp_1', teamId: 'team_1', assignedAt: new Date().toISOString() },
  { id: 'et_2', employeeId: 'emp_1', teamId: 'team_3', assignedAt: new Date().toISOString() },
  { id: 'et_3', employeeId: 'emp_2', teamId: 'team_1', assignedAt: new Date().toISOString() },
  { id: 'et_4', employeeId: 'emp_3', teamId: 'team_2', assignedAt: new Date().toISOString() },
  { id: 'et_5', employeeId: 'emp_4', teamId: 'team_1', assignedAt: new Date().toISOString() },
  { id: 'et_6', employeeId: 'emp_4', teamId: 'team_4', assignedAt: new Date().toISOString() },
  { id: 'et_7', employeeId: 'emp_5', teamId: 'team_3', assignedAt: new Date().toISOString() },
];


export const logs: Log[] = [
  { id: 'log_1', organisationId: 'org_1', userId: 'user_1', action: "User 'user_1' logged in.", meta: { userId: 'user_1'}, timestamp: new Date(Date.now() - 1 * 60 * 1000).toISOString() },
  { id: 'log_2', organisationId: 'org_1', userId: 'user_1', action: "User 'user_1' added a new employee with ID emp_5.", meta: { userId: 'user_1', employeeId: 'emp_5' }, timestamp: new Date(Date.now() - 5 * 60 * 1000).toISOString() },
  { id: 'log_3', organisationId: 'org_1', userId: 'user_1', action: "User 'user_1' added a new team with ID team_4.", meta: { userId: 'user_1', teamId: 'team_4' }, timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString() },
  { id: 'log_4', organisationId: 'org_1', userId: 'user_1', action: "User 'user_1' assigned employee emp_4 to team team_4.", meta: { userId: 'user_1', employeeId: 'emp_4', teamId: 'team_4' }, timestamp: new Date(Date.now() - 12 * 60 * 1000).toISOString() },
  { id: 'log_5', organisationId: 'org_1', userId: 'user_1', action: "User 'user_1' updated employee emp_2.", meta: { userId: 'user_1', employeeId: 'emp_2' }, timestamp: new Date(Date.now() - 20 * 60 * 1000).toISOString() },
];
