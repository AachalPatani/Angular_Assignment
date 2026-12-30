// Data structure for a user record stored in JSON Server
export interface user {
  id?: number | string; // Supports both numeric IDs and JSON Server v1 string IDs
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  createdAt?: Date;
}
