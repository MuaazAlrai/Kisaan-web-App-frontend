import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { OzarService } from '../../../core/services/ozar.service';
import { KisanService } from '../../../core/services/kisan.service';
import { Ozar } from '../../../core/models/ozar.model';
import { Kisan } from '../../../core/models/kisan.model';

@Component({
  selector: 'app-ozar-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width:560px;">
      <div class="page-header">
        <h1 class="page-title">{{ isEdit ? 'Edit' : 'Add' }} Ozar</h1>
        <a routerLink="/ozar" class="btn btn-outline-secondary btn-sm"><i class="bi bi-arrow-left me-1"></i>Back</a>
      </div>
      <div class="card p-4">
        <div class="mb-3">
          <label class="form-label fw-semibold small">Ozar Name</label>
          <input type="text" class="form-control" [(ngModel)]="name" placeholder="Tractor, Hal, Rager...">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Brand</label>
          <input type="text" class="form-control" [(ngModel)]="brand" placeholder="Massey Ferguson...">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Quantity</label>
          <input type="number" class="form-control" [(ngModel)]="quantity" min="1">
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
          <a routerLink="/ozar" class="btn btn-outline-secondary">Cancel</a>
        </div>
      </div>
    </div>
  `
})
export class OzarFormComponent implements OnInit {
  name = ''; brand = ''; quantity = 1; kisanId = 0;
  kisans: Kisan[] = []; loading = false; isEdit = false; editId: number | null = null;

  constructor(private ozarService: OzarService, private kisanService: KisanService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    this.kisanService.getAll().subscribe((d: Kisan[]) => this.kisans = d);
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true; this.editId = +id;
      this.ozarService.getById(this.editId).subscribe((o: Ozar) => {
        this.name = o.name; this.brand = o.brand; this.quantity = o.quantity; this.kisanId = o.kisanId;
      });
    }
  }

  save() {
    this.loading = true;
    const dto = { name: this.name, brand: this.brand, quantity: this.quantity, kisanId: this.kisanId };
    const call = this.isEdit ? this.ozarService.update(this.editId!, dto) : this.ozarService.create(dto);
    call.subscribe({ next: () => this.router.navigate(['/ozar']), error: () => this.loading = false });
  }
}