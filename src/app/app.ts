import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule , FormGroup , FormBuilder , Validator, Validators} from '@angular/forms';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [CommonModule , ReactiveFormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = 'form-validation';

  myform: FormGroup;
constructor( private fb: FormBuilder){
  this.myform = this.fb.group({
    name: ['' , [Validators.required, Validators.minLength(6)]],
    email: ['' , [Validators.required, Validators.email]],
    password: ['' , [Validators.required, Validators.minLength(8)]],
  });
}
onSubmit(){
  if(this.myform.valid){
    console.log(this.myform.value);
    alert("Form Submitted");
  }
  else{
        alert("Fill the form Correctly");
  }
}
}
