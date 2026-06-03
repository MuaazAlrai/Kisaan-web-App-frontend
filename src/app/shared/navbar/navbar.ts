import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-dark px-4" style="background:#1a3a2a; height:60px;">
      <a class="navbar-brand fw-bold fs-5" routerLink="/dashboard">
        <i class="bi bi-tree-fill me-2 text-success"></i>KisanTrack
      </a>
      <div class="ms-auto d-flex align-items-center gap-3">
        <span class="text-light small">
          <i class="bi bi-person-circle me-1"></i>{{ auth.getFullName() }}
        </span>
        <button class="btn btn-outline-light btn-sm" (click)="auth.logout()">
          <i class="bi bi-box-arrow-right me-1"></i>Logout
        </button>
      </div>
    </nav>
  `
})
export class NavbarComponent {
  constructor(public auth: AuthService) {}
}