export const USER_ROLE = {
  ADMIN: 1,
  USER: 2,
} as const;

//Creates a union type 1 | 2 automatically derived from USER_ROLE.
export type UserRole = (typeof USER_ROLE)[keyof typeof USER_ROLE];

export interface user {
  id?: number | string;
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  role: UserRole;
  createdAt?: Date | string;
}
