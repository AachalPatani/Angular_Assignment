import { Component, OnInit, signal } from '@angular/core';
import {
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { Title } from '@angular/platform-browser';
import { Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { USER_ROLE } from '../interface/user';
import { Auth } from '../service/auth';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.scss',
  templateUrl: './login.html',
})
export class Login implements OnInit {
  // Tracks submit state to disable the button and prevent duplicate login requests.
  isSubmitting = signal(false);

  loginForm = new FormGroup({
    // Pattern requires a full domain with extension (e.g. .com), since Validators.email alone allows "a@gmail".
    email: new FormControl('', [
      Validators.required,
      Validators.email,
      Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ]),
    password: new FormControl('', [Validators.required]),
  });

  constructor(
    private auth: Auth,
    private router: Router,
    private toastr: ToastrService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Login');

    // Redirect already-logged-in users straight to their home page.
    if (this.auth.isLoggedIn()) {
      const target = this.auth.isAdmin() ? '/manage-users' : '/my-profile';
      this.router.navigate([target]);
    }
  }

  async submitLogin(): Promise<void> {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      this.toastr.error('Please enter a valid email and password', 'Validation Error');
      return;
    }

    const email = (this.loginForm.value.email ?? '').trim();
    const password = this.loginForm.value.password ?? '';

    this.isSubmitting.set(true);
    try {
      const loggedInUser = await this.auth.login(email, password);

      if (!loggedInUser) {
        this.toastr.error('Invalid email or password', 'Login Failed');
        return;
      }

      this.toastr.success(`Welcome, ${loggedInUser.firstName}!`, 'Login Successful');

      // Route Admin (1) to Manage Users and regular User (2) to My Profile.
      if (loggedInUser.role === USER_ROLE.ADMIN) {
        this.router.navigate(['/manage-users']);
      } else {
        this.router.navigate(['/my-profile']);
      }
    } catch {
      this.toastr.error('Unable to login. Is JSON Server running?', 'Error');
    } finally {
      // Always re-enable the Login button after the request finishes.
      this.isSubmitting.set(false);
    }
  }
}
