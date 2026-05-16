import { AuthService } from './../../../../services/auth.service';
import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { email, form, FormField, required } from '@angular/forms/signals';
import { Router } from '@angular/router';

interface LoginData {
  email: string;
  password: string;
}

@Component({
  selector: 'app-login-modal',
  imports: [FormsModule, FormField],
  templateUrl: './login-modal.html',
  styleUrl: './login-modal.scss',
  standalone: true,
})
export class LoginModal {
  private authService = inject(AuthService);
  private router = inject(Router);

  loginModel = signal<LoginData>({
    email: '',
    password: '',
  });

  loginForm = form(this.loginModel, (schemaPath) => {
    required(schemaPath.email, { message: 'Email is required' });
    email(schemaPath.email, { message: 'Enter a valid email address' });
    required(schemaPath.password, { message: 'Password is required' });
  });

  onSubmit(event: Event) {
    event.preventDefault();

    const payload = this.loginModel();

    this.authService.login(payload).subscribe({
      next: (response) => {
        console.log('LOGIN SUCCESS');
        console.log(response);
        this.router.navigate(['/']);
      },
      error: (error) => {
        console.error('LOGIN ERROR');
        console.error(error);
      },
    });
  }
}
