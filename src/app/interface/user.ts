// Data structure for a user record stored in JSON Server
export interface user {
  id?: number; // Assigned automatically by JSON Server on creation
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt?: Date;
}
