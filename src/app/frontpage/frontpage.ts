import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
  data: user[] = [];

  constructor(
    private users: Users,
    private cdr: ChangeDetectorRef,
    private toastr: ToastrService,
    private titleService: Title
  ) {}

  ngOnInit(): void {
    this.titleService.setTitle('Manage Users');
    this.showall();
  }

  showall(): void {
    this.users.getuserlist().subscribe({
      next: (data: user[]) => {
        //for newest first user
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
        this.data = this.data.filter((u) => u.id !== item.id);
        this.cdr.detectChanges();
      },
      error: () => {
        this.toastr.error('Failed to delete user', 'Error');
      },
    });
  }
}
