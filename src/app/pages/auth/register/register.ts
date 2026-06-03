import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div class="auth-wrapper">
      <div class="auth-card">
        <div class="text-center mb-4">
          <i class="bi bi-tree-fill text-success" style="font-size:2.5rem;"></i>
          <h2 class="fw-bold mt-2" style="color:#1a3a2a;">Create Account</h2>
          <p class="text-muted small">Register to get started</p>
        </div>
        <div class="alert alert-danger small py-2" *ngIf="error">{{ error }}</div>
        <div class="alert alert-success small py-2" *ngIf="success">{{ success }}</div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Full Name</label>
          <input type="text" class="form-control" [(ngModel)]="fullName" placeholder="Muhammad Ali">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Email</label>
          <input type="email" class="form-control" [(ngModel)]="email" placeholder="you@example.com">
        </div>
        <div class="mb-4">
          <label class="form-label fw-semibold small">Password</label>
          <input type="password" class="form-control" [(ngModel)]="password" placeholder="Min 6 characters">
        </div>
        <button class="btn btn-primary w-100 py-2" (click)="register()" [disabled]="loading">
          <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
          Register
        </button>
        <p class="text-center text-muted small mt-3">
          Already have an account?
          <a routerLink="/login" style="color:#1a3a2a; font-weight:600;">Sign In</a>
        </p>
      </div>
    </div>
  `
})
export class RegisterComponent {
  fullName = '';
  email = '';
  password = '';
  loading = false;
  error = '';
  success = '';

  constructor(private auth: AuthService, private router: Router) {}

  register() {
    this.loading = true;
    this.error = '';
    this.auth.register({ fullName: this.fullName, email: this.email, password: this.password }).subscribe({
      next: () => { this.success = 'Registered! Redirecting...'; setTimeout(() => this.router.navigate(['/login']), 1500); },
      error: (err: any) => { this.error = err.error?.message || 'Registration failed'; this.loading = false; }
    });
  }
}