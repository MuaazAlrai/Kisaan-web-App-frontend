import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { KisanService } from '../../core/services/kisan.service';
import { FasalService } from '../../core/services/fasal.service';
import { OzarService } from '../../core/services/ozar.service';
import { ZameenService } from '../../core/services/zameen.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <div class="page-header">
        <h1 class="page-title">Dashboard</h1>
        <span class="text-muted small">Welcome back 👋</span>
      </div>
      <div class="row g-4 mb-4">
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card" style="background:linear-gradient(135deg,#1a3a2a,#2d5a3d);">
            <div class="d-flex justify-content-between align-items-start">
              <div><p class="mb-1 small opacity-75">Total Kisaan</p><h2 class="fw-bold mb-0">{{ kisanCount }}</h2></div>
              <i class="bi bi-people-fill fs-2 opacity-50"></i>
            </div>
            <a routerLink="/kisan" class="text-white-50 small text-decoration-none">View all →</a>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card" style="background:linear-gradient(135deg,#065f46,#059669);">
            <div class="d-flex justify-content-between align-items-start">
              <div><p class="mb-1 small opacity-75">Total Fasal</p><h2 class="fw-bold mb-0">{{ fasalCount }}</h2></div>
              <i class="bi bi-flower2 fs-2 opacity-50"></i>
            </div>
            <a routerLink="/fasal" class="text-white-50 small text-decoration-none">View all →</a>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card" style="background:linear-gradient(135deg,#78350f,#d97706);">
            <div class="d-flex justify-content-between align-items-start">
              <div><p class="mb-1 small opacity-75">Total Ozar</p><h2 class="fw-bold mb-0">{{ ozarCount }}</h2></div>
              <i class="bi bi-tools fs-2 opacity-50"></i>
            </div>
            <a routerLink="/ozar" class="text-white-50 small text-decoration-none">View all →</a>
          </div>
        </div>
        <div class="col-sm-6 col-xl-3">
          <div class="stat-card" style="background:linear-gradient(135deg,#1e3a5f,#2563eb);">
            <div class="d-flex justify-content-between align-items-start">
              <div><p class="mb-1 small opacity-75">Total Zameen</p><h2 class="fw-bold mb-0">{{ zameenCount }}</h2></div>
              <i class="bi bi-map-fill fs-2 opacity-50"></i>
            </div>
            <a routerLink="/zameen" class="text-white-50 small text-decoration-none">View all →</a>
          </div>
        </div>
      </div>
      <div class="card p-4">
        <h5 class="fw-bold mb-3" style="color:#1a3a2a;">Quick Actions</h5>
        <div class="d-flex flex-wrap gap-2">
          <a routerLink="/kisan/add" class="btn btn-primary btn-sm"><i class="bi bi-plus-circle me-1"></i>Add Kisaan</a>
          <a routerLink="/fasal/add" class="btn btn-success btn-sm"><i class="bi bi-plus-circle me-1"></i>Add Fasal</a>
          <a routerLink="/ozar/add" class="btn btn-warning btn-sm text-dark"><i class="bi bi-plus-circle me-1"></i>Add Ozar</a>
          <a routerLink="/zameen/add" class="btn btn-info btn-sm text-dark"><i class="bi bi-plus-circle me-1"></i>Add Zameen</a>
        </div>
      </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  kisanCount = 0; fasalCount = 0; ozarCount = 0; zameenCount = 0;

  constructor(
    private kisanService: KisanService,
    private fasalService: FasalService,
    private ozarService: OzarService,
    private zameenService: ZameenService
  ) {}

  ngOnInit() {
    this.kisanService.getAll().subscribe(d => this.kisanCount = d.length);
    this.fasalService.getAll().subscribe(d => this.fasalCount = d.length);
    this.ozarService.getAll().subscribe(d => this.ozarCount = d.length);
    this.zameenService.getAll().subscribe(d => this.zameenCount = d.length);
  }
}