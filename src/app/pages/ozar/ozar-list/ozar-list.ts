import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { OzarService } from '../../../core/services/ozar.service';
import { Ozar } from '../../../core/models/ozar.model';

@Component({
  selector: 'app-ozar-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <div class="page-header">
        <h1 class="page-title"><i class="bi bi-tools me-2"></i>Ozar</h1>
        <a routerLink="/ozar/add" class="btn btn-primary"><i class="bi bi-plus-circle me-1"></i>Add Ozar</a>
      </div>
      <div class="card">
        <div class="card-body p-0">
          <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-success"></div></div>
          <div *ngIf="!loading && ozars.length === 0" class="text-center py-5 text-muted">
            <i class="bi bi-tools fs-1 d-block mb-2"></i>No ozar found. <a routerLink="/ozar/add">Add one</a>
          </div>
          <table class="table mb-0" *ngIf="!loading && ozars.length > 0">
            <thead><tr>
              <th class="px-4">Name</th><th>Brand</th><th>Quantity</th><th>Kisaan ID</th><th class="px-4">Actions</th>
            </tr></thead>
            <tbody>
              <tr *ngFor="let o of ozars">
                <td class="px-4 fw-semibold">{{ o.name }}</td>
                <td>{{ o.brand }}</td>
                <td>{{ o.quantity }}</td>
                <td>{{ o.kisanId }}</td>
                <td class="px-4">
                  <a [routerLink]="['/ozar/edit', o.id]" class="btn btn-sm btn-outline-secondary me-1"><i class="bi bi-pencil"></i></a>
                  <button class="btn btn-sm btn-outline-danger" (click)="delete(o.id)"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class OzarListComponent implements OnInit {
  ozars: Ozar[] = [];
  loading = true;

  constructor(private ozarService: OzarService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.ozarService.getAll().subscribe({
      next: (d: Ozar[]) => { this.ozars = d; this.loading = false; },
      error: () => this.loading = false
    });
  }

  delete(id: number) {
    if (confirm('Delete this ozar?'))
      this.ozarService.delete(id).subscribe(() => this.load());
  }
}