import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../services/auth.service';
import { finalize } from 'rxjs';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ReactiveFormsModule, CommonModule]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loading = signal(false);
  errorMessage = signal<string | null>(null);

  loginForm = this.fb.group({
    username: ['', Validators.required],
    password: ['', Validators.required],
  });

  login() {
    if (this.loginForm.invalid) {
      return;
    }
    this.loading.set(true);
    this.errorMessage.set(null);
    
    const { username, password } = this.loginForm.value;

    this.authService.login({ username: username!, password: password! })
      .pipe(
        finalize(() => this.loading.set(false))
      )
      .subscribe({
        next: () => this.router.navigate(['/home']),
        error: (err) => this.errorMessage.set('Invalid username or password. Please try again.')
      });
  }
}
