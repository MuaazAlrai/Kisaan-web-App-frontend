import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { ZameenService } from '../../../core/services/zameen.service';
import { KisanService } from '../../../core/services/kisan.service';
import { Kisan } from '../../../core/models/kisan.model';

@Component({
  selector: 'app-zameen-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width:560px;">
      <div class="page-header">
        <h1 class="page-title">Add Zameen</h1>
        <a routerLink="/zameen" class="btn btn-outline-secondary btn-sm"><i class="bi bi-arrow-left me-1"></i>Back</a>
      </div>
      <div class="card p-4">
        <div class="mb-3">
          <label class="form-label fw-semibold small">Location</label>
          <input type="text" class="form-control" [(ngModel)]="location" placeholder="Village / District...">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Total Acre</label>
          <input type="number" class="form-control" [(ngModel)]="totalAcre">
        </div>
        <div class="mb-3">
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" [(ngModel)]="isLease" id="leaseToggle">
            <label class="form-check-label fw-semibold small" for="leaseToggle">Is Lease?</label>
          </div>
        </div>
        <div *ngIf="isLease">
          <div class="mb-3">
            <label class="form-label fw-semibold small">Total Lease Amount (Rs)</label>
            <input type="number" class="form-control" [(ngModel)]="leaseAmount">
          </div>
          <div class="mb-3">
            <label class="form-label fw-semibold small">Lease Per Acre (Rs)</label>
            <input type="number" class="form-control" [(ngModel)]="leaseAmountPerAcre">
          </div>
        </div>
        <div class="mb-4">
          <label class="form-label fw-semibold small">Kisaan</label>
          <select class="form-select" [(ngModel)]="kisanId">
            <option [value]="0" disabled>Select kisaan...</option>
            <option *ngFor="let k of kisans" [value]="k.id">{{ k.name }}</option>
          </select>
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-primary px-4" (click)="save()" [disabled]="loading">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
            Save
          </button>
          <a routerLink="/zameen" class="btn btn-outline-secondary">Cancel</a>
        </div>
      </div>
    </div>
  `
})
export class ZameenFormComponent implements OnInit {
  totalAcre = 0; isLease = false; leaseAmount = 0; leaseAmountPerAcre = 0;
  location = ''; kisanId = 0; kisans: Kisan[] = []; loading = false;

  constructor(private zameenService: ZameenService, private kisanService: KisanService, private router: Router) {}

  ngOnInit() {
    this.kisanService.getAll().subscribe((d: Kisan[]) => this.kisans = d);
  }

  save() {
    this.loading = true;
    const dto = { totalAcre: this.totalAcre, isLease: this.isLease, leaseAmount: this.leaseAmount, leaseAmountPerAcre: this.leaseAmountPerAcre, location: this.location, kisanId: this.kisanId };
    this.zameenService.create(dto).subscribe({
      next: () => this.router.navigate(['/zameen']),
      error: () => this.loading = false
    });
  }
}