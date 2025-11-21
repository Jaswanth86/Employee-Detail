export type Organisation = {
  id: string;
  name: string;
  createdAt: string;
};

export type User = {
  id: string;
  organisationId: string;
  name: string;
  email: string;
  passwordHash: string;
  createdAt: string;
  avatarUrl: string;
};

export type Employee = {
  id: string;
  organisationId: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  createdAt: string;
  teamIds: string[];
};

export type Team = {
  id: string;
  organisationId: string;
  name: string;
  description: string | null;
  createdAt: string;
};

export type EmployeeTeam = {
  id: string;
  employeeId: string;
  teamId: string;
  assignedAt: string;
};

export type Log = {
  id:string;
  organisationId: string;
  userId: string;
  action: string;
  meta: Record<string, any>;
  timestamp: string;
};
