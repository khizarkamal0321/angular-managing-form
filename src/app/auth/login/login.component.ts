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
  isSubmitting = false;
  onSubmit(loginForm: NgForm) {
    if (!loginForm.valid) {
      return;
    }
    const enteredEmail: string = loginForm.form.value.email;
    const enteredPassword: string = loginForm.form.value.password;
    this.isSubmitting = true;
    setTimeout(() => {
      this.isSubmitting = false;
      loginForm.reset();
    }, 1000);
  }
}
