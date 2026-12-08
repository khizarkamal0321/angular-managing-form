import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
  imports: [FormsModule],
})
export class LoginComponent {
  onSubmit(loginForm: NgForm) {
    const enteredEmail = loginForm.form.value.email;
    const enteredPassword = loginForm.form.value.password;
    console.log('Form submitted', loginForm);
    console.log(enteredEmail);
    console.log(enteredPassword);
  }
}
