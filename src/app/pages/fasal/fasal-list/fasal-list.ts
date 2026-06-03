import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FasalService } from '../../../core/services/fasal.service';
import { Fasal } from '../../../core/models/fasal.model';

@Component({
  selector: 'app-fasal-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <div class="page-header">
        <h1 class="page-title"><i class="bi bi-flower2 me-2"></i>Fasal</h1>
        <a routerLink="/fasal/add" class="btn btn-primary"><i class="bi bi-plus-circle me-1"></i>Add Fasal</a>
      </div>
      <div class="card">
        <div class="card-body p-0">
          <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-success"></div></div>
          <div *ngIf="!loading && fasals.length === 0" class="text-center py-5 text-muted">
            <i class="bi bi-flower2 fs-1 d-block mb-2"></i>No fasal found. <a routerLink="/fasal/add">Add one</a>
          </div>
          <table class="table mb-0" *ngIf="!loading && fasals.length > 0">
            <thead><tr>
              <th class="px-4">Name</th><th>Acre Used</th><th>Sowing Date</th><th>Harvest Date</th><th>Kisaan ID</th><th class="px-4">Actions</th>
            </tr></thead>
            <tbody>
              <tr *ngFor="let f of fasals">
                <td class="px-4 fw-semibold">{{ f.name }}</td>
                <td>{{ f.acreUsed }} ac</td>
                <td>{{ f.sowingDate | date:'mediumDate' }}</td>
                <td>{{ f.harvestDate ? (f.harvestDate | date:'mediumDate') : '—' }}</td>
                <td>{{ f.kisanId }}</td>
                <td class="px-4">
                  <a [routerLink]="['/fasal/edit', f.id]" class="btn btn-sm btn-outline-secondary me-1"><i class="bi bi-pencil"></i></a>
                  <button class="btn btn-sm btn-outline-danger" (click)="delete(f.id)"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class FasalListComponent implements OnInit {
  fasals: Fasal[] = [];
  loading = true;

  constructor(private fasalService: FasalService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.fasalService.getAll().subscribe({
      next: (d: Fasal[]) => { this.fasals = d; this.loading = false; },
      error: () => this.loading = false
    });
  }

  delete(id: number) {
    if (confirm('Delete this fasal?'))
      this.fasalService.delete(id).subscribe(() => this.load());
  }
}