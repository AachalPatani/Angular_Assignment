import { Component, OnInit, computed, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { user } from '../interface/user';
import { Users } from '../service/users';

@Component({
  imports: [RouterLink],
  selector: 'app-frontpage',
  styleUrl: './frontpage.scss',
  templateUrl: './frontpage.html',
})
export class Frontpage implements OnInit {
  data = signal<user[]>([]);
  page = signal(1);
  pageSize = 5;

  constructor(
    private usersService: Users,
    private toastr: ToastrService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Manage Users');
    this.showall();
  }

  // computed() signals automatically recalculate whenever data() or page() changes.

  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.data().length / this.pageSize))
  );

  pageNumbers = computed(() => {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages(); i++) {
      pages.push(i);
    }
    return pages;
  });

  paginatedUsers = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.data().slice(start, start + this.pageSize);
  });

  goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > this.totalPages()) {
      return;
    }
    this.page.set(pageNumber);
  }

  showall(): void {
    this.usersService.getuserlist().subscribe({
      next: (data: user[]) => {
        this.data.set(data.reverse());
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

    this.usersService.deleteUser(item.id).subscribe({
      next: () => {
        this.toastr.success('User deleted successfully!', 'Success');
        this.data.update((list) => list.filter((u) => u.id !== item.id));
        if (this.page() > this.totalPages()) {
          this.page.set(this.totalPages());
        }
      },
      error: () => {
        this.toastr.error('Failed to delete user', 'Error');
      },
    });
  }
}
