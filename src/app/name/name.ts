import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [FormsModule],
  selector: 'app-name',
  styleUrl: './name.scss',
  templateUrl: './name.html',
})
export class Name {
  name:string = '';
  submittedName :string = '';

  onSubmit() {
    this.submittedName = this.name.trim();
  }
}
