import { Component, OnInit, computed, signal } from '@angular/core';
import { Title } from '@angular/platform-browser';
import { RouterLink } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { user } from '../interface/user';
import { Users } from '../service/users';

// Manage Users page with paginated table, Edit links, and Delete confirmation
@Component({
  imports: [RouterLink],
  selector: 'app-frontpage',
  styleUrl: './frontpage.scss',
  templateUrl: './frontpage.html',
})
export class Frontpage implements OnInit {
  // Signals automatically trigger view updates in Angular's zoneless change detection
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

  // Total number of pages (minimum 1 so pagination stays valid even when empty)
  totalPages = computed(() =>
    Math.max(1, Math.ceil(this.data().length / this.pageSize))
  );

  // Array of page numbers [1, 2, ..., totalPages] used to render pagination buttons
  pageNumbers = computed(() => {
    const pages: number[] = [];
    for (let i = 1; i <= this.totalPages(); i++) {
      pages.push(i);
    }
    return pages;
  });

  // Slice of users belonging to the currently active page
  paginatedUsers = computed(() => {
    const start = (this.page() - 1) * this.pageSize;
    return this.data().slice(start, start + this.pageSize);
  });

  // Navigate to a valid page number
  goToPage(pageNumber: number): void {
    if (pageNumber < 1 || pageNumber > this.totalPages()) {
      return;
    }
    this.page.set(pageNumber);
  }

  // Load all users and reverse the list so newly added users appear at the top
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

  // Ask for confirmation, delete the user via API, and remove them from the list immediately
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
        this.data.update((list) =>
          list.filter((u) => String(u.id) !== String(item.id))
        );
        // Move back a page if deleting the last item left the current page empty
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
