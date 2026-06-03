import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ZameenService } from '../../../core/services/zameen.service';
import { Zameen } from '../../../core/models/zameen.model';

@Component({
  selector: 'app-zameen-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <div class="page-header">
        <h1 class="page-title"><i class="bi bi-map-fill me-2"></i>Zameen</h1>
        <a routerLink="/zameen/add" class="btn btn-primary"><i class="bi bi-plus-circle me-1"></i>Add Zameen</a>
      </div>
      <div class="card">
        <div class="card-body p-0">
          <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-success"></div></div>
          <div *ngIf="!loading && zameens.length === 0" class="text-center py-5 text-muted">
            <i class="bi bi-map fs-1 d-block mb-2"></i>No zameen found. <a routerLink="/zameen/add">Add one</a>
          </div>
          <table class="table mb-0" *ngIf="!loading && zameens.length > 0">
            <thead><tr>
              <th class="px-4">Location</th><th>Total Acre</th><th>Type</th>
              <th>Lease Amount</th><th>Per Acre</th><th>Kisaan ID</th><th class="px-4">Actions</th>
            </tr></thead>
            <tbody>
              <tr *ngFor="let z of zameens">
                <td class="px-4 fw-semibold">{{ z.location }}</td>
                <td>{{ z.totalAcre }} ac</td>
                <td><span [class]="z.isLease ? 'badge-lease' : 'badge-own'">{{ z.isLease ? 'Lease' : 'Own' }}</span></td>
                <td>{{ z.isLease ? ('Rs ' + z.leaseAmount) : '—' }}</td>
                <td>{{ z.isLease ? ('Rs ' + z.leaseAmountPerAcre) : '—' }}</td>
                <td>{{ z.kisanId }}</td>
                <td class="px-4">
                  <button class="btn btn-sm btn-outline-danger" (click)="delete(z.id)"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class ZameenListComponent implements OnInit {
  zameens: Zameen[] = [];
  loading = true;

  constructor(private zameenService: ZameenService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.zameenService.getAll().subscribe({
      next: (d: Zameen[]) => { this.zameens = d; this.loading = false; },
      error: () => this.loading = false
    });
  }

  delete(id: number) {
    if (confirm('Delete this zameen?'))
      this.zameenService.delete(id).subscribe(() => this.load());
  }
}