import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { FasalService } from '../../../core/services/fasal.service';
import { KisanService } from '../../../core/services/kisan.service';
import { Fasal } from '../../../core/models/fasal.model';
import { Kisan } from '../../../core/models/kisan.model';

@Component({
  selector: 'app-fasal-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width:560px;">
      <div class="page-header">
        <h1 class="page-title">{{ isEdit ? 'Edit' : 'Add' }} Fasal</h1>
        <a routerLink="/fasal" class="btn btn-outline-secondary btn-sm"><i class="bi bi-arrow-left me-1"></i>Back</a>
      </div>
      <div class="card p-4">
        <div class="mb-3">
          <label class="form-label fw-semibold small">Fasal Name</label>
          <input type="text" class="form-control" [(ngModel)]="name" placeholder="Gandum, Makai, Chawal...">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Acre Used</label>
          <input type="number" class="form-control" [(ngModel)]="acreUsed">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Sowing Date</label>
          <input type="date" class="form-control" [(ngModel)]="sowingDate">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Harvest Date <span class="text-muted">(optional)</span></label>
          <input type="date" class="form-control" [(ngModel)]="harvestDate">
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
            {{ isEdit ? 'Update' : 'Save' }}
          </button>
          <a routerLink="/fasal" class="btn btn-outline-secondary">Cancel</a>
        </div>
      </div>
    </div>
  `
})
export class FasalFormComponent implements OnInit {
  name = ''; acreUsed = 0; sowingDate = ''; harvestDate = ''; kisanId = 0;
  kisans: Kisan[] = []; loading = false; isEdit = false; editId: number | null = null;

  constructor(private fasalService: FasalService, private kisanService: KisanService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.kisanService.getAll().subscribe((d: Kisan[]) => this.kisans = d);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true; this.editId = +id;
      this.fasalService.getById(this.editId).subscribe((f: Fasal) => {
        this.name = f.name; this.acreUsed = f.acreUsed;
        this.sowingDate = f.sowingDate.split('T')[0];
        this.harvestDate = f.harvestDate ? f.harvestDate.split('T')[0] : '';
        this.kisanId = f.kisanId;
      });
    }
  }

  save() {
    this.loading = true;
    const dto = { name: this.name, acreUsed: this.acreUsed, sowingDate: this.sowingDate, harvestDate: this.harvestDate || undefined, kisanId: this.kisanId };
    const call = this.isEdit ? this.fasalService.update(this.editId!, dto) : this.fasalService.create(dto);
    call.subscribe({ next: () => this.router.navigate(['/fasal']), error: () => this.loading = false });
  }
}