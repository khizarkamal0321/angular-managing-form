import {
  afterNextRender,
  Component,
  inject,
  viewChild,
  DestroyRef,
} from '@angular/core';
import { debounceTime } from 'rxjs';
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
  form = viewChild<NgForm>('loginForm');
  distroyRef = inject(DestroyRef);

  constructor() {
    afterNextRender(() => {
      const savedForm = window.localStorage.getItem('savedForm');

      if (savedForm) {
        const loadedForm = JSON.parse(savedForm);
        setTimeout(() => {
          this.form()?.setValue({ email: loadedForm.email, password: '' });
        }, 1);
      }

      const subscription = this.form()
        ?.valueChanges?.pipe(debounceTime(500))
        ?.subscribe({
          next: (value) => {
            window.localStorage.setItem(
              'savedForm',
              JSON.stringify({ email: value.email }),
            );
          },
        });
      this.distroyRef.onDestroy(() => subscription?.unsubscribe());
    });
  }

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
