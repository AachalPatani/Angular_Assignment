import { Service, inject } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { USER_ROLE, user } from '../interface/user';
import { decryptPassword } from '../utils/password';
import { Users } from './users';

//Omit (typescript utility) creates a copy of the user type with password removed, guaranteeing we never keep a password in localStorage.
export type AuthUser = Omit<user, 'password'>;

@Service()
export class Auth {
  private readonly storageKey = 'loggedInUser';
  private users = inject(Users);

  /**Yahan async ka matlab hai ki login() ek asynchronous function hai.
Is function mein hum users ki list fetch kar rahe hain. In operations mein time lag sakta hai.
async function hamesha Promise return karta hai */

  async login(email: string, password: string): Promise<AuthUser | null> {
    const usersList = await firstValueFrom(this.users.getuserlist());
    const normalizedEmail = email.trim().toLowerCase();

    // AES uses a random salt, so we decrypt the stored password to compare with the entered one.
    const matchedUser = usersList.find(
      (u) =>
        u.email.toLowerCase() === normalizedEmail &&
        decryptPassword(u.password) === password
    );

    if (!matchedUser) {
      return null;
    }

    return this.setCurrentUser(matchedUser);
  }

  // Stores user details (without password) in localStorage to persist the login session.
  setCurrentUser(userData: user | AuthUser): AuthUser {
    const safeUser: AuthUser = {
      id: userData.id,
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      role: userData.role,
      createdAt: userData.createdAt,
    };
    localStorage.setItem(this.storageKey, JSON.stringify(safeUser));
    return safeUser;
  }

  // Reads the saved session from localStorage; clears it if the JSON is corrupted.
  getCurrentUser(): AuthUser | null {
    const stored = localStorage.getItem(this.storageKey);
    if (!stored) {
      return null;
    }

    try {
      return JSON.parse(stored) as AuthUser;
    } catch {
      localStorage.removeItem(this.storageKey);
      return null;
    }
  }

  isLoggedIn(): boolean {
    return this.getCurrentUser() !== null;
  }

  // Checks whether the currently logged-in user has the Admin role (1).
  isAdmin(): boolean {
    return this.getCurrentUser()?.role === USER_ROLE.ADMIN;
  }

  // Clears the saved session from localStorage.
  logout(): void {
    localStorage.removeItem(this.storageKey);
  }
}
