import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { user } from '../interface/user';
import { Auth } from '../service/auth';
import { Users } from '../service/users';

@Component({
  imports: [RouterLink],
  selector: 'app-frontpage',
  styleUrl: './frontpage.scss',
  templateUrl: './frontpage.html',
})
export class Frontpage implements OnInit {
  data: user[] = [];
  page = 1;
  pageSize = 5;

  constructor(
    private users: Users,
    private auth: Auth,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
    private titleService: Title
  ) {}

  // Clears the session and redirects the user back to the Login page.
  logout(): void {
    this.auth.logout();
    this.toastr.info('Logged out successfully', 'Logout');
    this.router.navigate(['/login']);
  }

  ngOnInit(): void {
    this.titleService.setTitle('Manage Users');
    this.showall();
  }

  get totalPages(): number {
    return Math.max(1, Math.ceil(this.data.length / this.pageSize));
  }

  get pageNumbers(): number[] {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages; i++) {
      pages.push(i);
    }
    return pages;
  }

  get paginatedUsers(): user[] {
    const start = (this.page - 1) * this.pageSize;
    return this.data.slice(start, start + this.pageSize);
  }

  goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > this.totalPages) {
      return;
    }
    this.page = pageNumber;
  }

  showall(): void {
    this.users.getuserlist().subscribe({
      next: (data: user[]) => {
        this.data = data.reverse();
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Failed to load users:', err);
        this.toastr.error('Failed to load users. Is JSON Server running?', 'Error');
      },
    });
  }

  deleteUser(item: user): void {
    if (item.id === undefined) {
      return;
    }

    const confirmed = confirm(
      `Are you sure you want to delete ${item.firstName} ${item.lastName}?`
    );

    if (!confirmed) {
      return;
    }

    this.users.deleteUser(item.id).subscribe({
      next: () => {
        this.toastr.success('User deleted successfully!', 'Success');
        this.data = this.data.filter((u) => String(u.id) !== String(item.id));
        if (this.page > this.totalPages) {
          this.page = this.totalPages;
        }
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastr.error('Failed to delete user', 'Error');
      },
    });
  }
}
