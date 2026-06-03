import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { KisanService } from '../../../core/services/kisan.service';
import { Kisan } from '../../../core/models/kisan.model';

@Component({
  selector: 'app-kisan-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <div>
      <div class="page-header">
        <h1 class="page-title"><i class="bi bi-people-fill me-2"></i>Kisaan</h1>
        <a routerLink="/kisan/add" class="btn btn-primary"><i class="bi bi-plus-circle me-1"></i>Add Kisaan</a>
      </div>
      <div class="card">
        <div class="card-body p-0">
          <div *ngIf="loading" class="text-center py-5"><div class="spinner-border text-success"></div></div>
          <div *ngIf="!loading && kisans.length === 0" class="text-center py-5 text-muted">
            <i class="bi bi-people fs-1 d-block mb-2"></i>No kisaan found. <a routerLink="/kisan/add">Add one</a>
          </div>
          <table class="table mb-0" *ngIf="!loading && kisans.length > 0">
            <thead><tr>
              <th class="px-4">Name</th><th>Phone</th><th>Total Zameen</th>
              <th>Own</th><th>Lease</th><th>Free</th><th class="px-4">Actions</th>
            </tr></thead>
            <tbody>
              <tr *ngFor="let k of kisans">
                <td class="px-4">
                  <div class="d-flex align-items-center gap-2">
                    <div class="rounded-circle bg-success text-white d-flex align-items-center justify-content-center"
                         style="width:36px;height:36px;font-weight:700;">
                      {{ k.name.charAt(0).toUpperCase() }}
                    </div>
                    <span class="fw-semibold">{{ k.name }}</span>
                  </div>
                </td>
                <td>{{ k.phoneNumber }}</td>
                <td><span class="fw-semibold">{{ k.totalZameen }}</span> ac</td>
                <td>{{ k.ownZameen }} ac</td>
                <td>{{ k.leaseZameen }} ac</td>
                <td>{{ k.freeZameen }} ac</td>
                <td class="px-4">
                  <a [routerLink]="['/kisan/edit', k.id]" class="btn btn-sm btn-outline-secondary me-1"><i class="bi bi-pencil"></i></a>
                  <button class="btn btn-sm btn-outline-danger" (click)="delete(k.id)"><i class="bi bi-trash"></i></button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  `
})
export class KisanListComponent implements OnInit {
  kisans: Kisan[] = [];
  loading = true;

  constructor(private kisanService: KisanService) {}
  ngOnInit() { this.load(); }

  load() {
    this.loading = true;
    this.kisanService.getAll().subscribe({
      next: (d: Kisan[]) => { this.kisans = d; this.loading = false; },
      error: () => this.loading = false
    });
  }

  delete(id: number) {
    if (confirm('Delete this kisaan?'))
      this.kisanService.delete(id).subscribe(() => this.load());
  }
}