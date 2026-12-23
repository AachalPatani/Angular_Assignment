import { Component } from '@angular/core';
import { FormControl, FormGroup, FormsModule } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';

@Component({
  imports: [FormsModule,FormControl,ToastrService ],
  selector: 'app-add-user',
  styleUrl: './add-user.scss',
  templateUrl: './add-user.html',
})
export class AddUser {
 fname:string|null=null;
 lname:string|null=null;
 email:string|null=null;
  pass:any|null=null;
  cpass:any|null=null;
  validform:boolean=true;

 registrationForm = new FormGroup({

    fname: new FormControl('', [Validators.required,Validators.minLength(2),Validators.maxLength(15)]);
    lname:new FormControl('', [Validators.required,Validators.minLength(2),Validators.maxLength(15)]);
    email:new FormControl('', [Validators.required, Validators.email]);
    pass:new FormControl('', [Validators.required, Validators.minLength(6),Validators.maxLength(16)]);
    cpass:new FormControl('', [Validators.required, Validators.minLength(6), Validators.maxLength(16)]);
  },
validate:passmatch;
 );

//pass matching
passmatch(){
if(pass!=cpass){
this.validform=false;
}
}

submitForm() {

  if (this.registrationForm.invalid) {

    this.toastr.error(
      'Please enter valid details',
      'Validation Error'
    );

    this.registrationForm.markAllAsTouched();

    return;
  }

  this.toastr.success(
    'Registration successful!',
    'Success'
  );

  console.log(this.registrationForm.value);
}

}
