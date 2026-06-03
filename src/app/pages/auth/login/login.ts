import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="text-center mb-4">
          <i class="bi bi-tree-fill text-success" style="font-size:2.5rem;"></i>
          <h2 class="fw-bold mt-2" style="color:#1a3a2a;">KisanTrack</h2>
          <p class="text-muted small">Sign in to your account</p>
        </div>
        <div class="alert alert-danger small py-2" *ngIf="error">{{ error }}</div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Email</label>
          <input type="email" class="form-control" [(ngModel)]="email" placeholder="you@example.com">
        </div>
        <div class="mb-4">
          <label class="form-label fw-semibold small">Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" placeholder="••••••••">
        </div>
        <button class="btn btn-primary w-100 py-2" (click)="login()" [disabled]="loading">
          <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
          Sign In
        </button>
        <p class="text-center text-muted small mt-3">
          Don't have an account?
          <a routerLink="/register" style="color:#1a3a2a; font-weight:600;">Register</a>
        </p>
      </div>
    </div>
  `
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  login() {
    this.loading = true;
    this.error = '';
    this.auth.login({ email: this.email, password: this.password }).subscribe({
      next: () => this.router.navigate(['/dashboard']),
      error: () => { this.error = 'Invalid email or password'; this.loading = false; }
    });
  }
}