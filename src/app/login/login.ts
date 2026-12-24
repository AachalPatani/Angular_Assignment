import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  isSubmitting = false;

  loginForm = new FormGroup({
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required]),
  });

  constructor(
    private auth: Auth,
    private router: Router,
    private toastr: ToastrService,
    private titleService: Title,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Login');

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

    this.isSubmitting = true;
    try {
      const loggedInUser = await this.auth.login(email, password);

      if (!loggedInUser) {
        this.toastr.error('Invalid email or password', 'Login Failed');
        return;
      }

      this.toastr.success(`Welcome, ${loggedInUser.firstName}!`, 'Login Successful');

      if (loggedInUser.role === USER_ROLE.ADMIN) {
        this.router.navigate(['/manage-users']);
      } else {
        this.router.navigate(['/my-profile']);
      }
    } catch {
      this.toastr.error('Unable to login. Is JSON Server running?', 'Error');
    } finally {
      this.isSubmitting = false;
      this.cdr.detectChanges();
    }
  }
}
