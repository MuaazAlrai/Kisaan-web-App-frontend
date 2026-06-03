import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute, RouterModule } from '@angular/router';
import { KisanService } from '../../../core/services/kisan.service';
import { Kisan } from '../../../core/models/kisan.model';

@Component({
  selector: 'app-kisan-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  template: `
    <div style="max-width:560px;">
      <div class="page-header">
        <h1 class="page-title">{{ isEdit ? 'Edit' : 'Add' }} Kisaan</h1>
        <a routerLink="/kisan" class="btn btn-outline-secondary btn-sm"><i class="bi bi-arrow-left me-1"></i>Back</a>
      </div>
      <div class="card p-4">
        <div class="mb-3">
          <label class="form-label fw-semibold small">Full Name</label>
          <input type="text" class="form-control" [(ngModel)]="name" placeholder="Muhammad Ali">
        </div>
        <div class="mb-3">
          <label class="form-label fw-semibold small">Phone Number</label>
          <input type="text" class="form-control" [(ngModel)]="phoneNumber" placeholder="03001234567">
        </div>
        <div class="mb-4">
          <label class="form-label fw-semibold small">Photo URL <span class="text-muted">(optional)</span></label>
          <input type="text" class="form-control" [(ngModel)]="photoUrl" placeholder="https://...">
        </div>
        <div class="d-flex gap-2">
          <button class="btn btn-primary px-4" (click)="save()" [disabled]="loading">
            <span *ngIf="loading" class="spinner-border spinner-border-sm me-2"></span>
            {{ isEdit ? 'Update' : 'Save' }}
          </button>
          <a routerLink="/kisan" class="btn btn-outline-secondary">Cancel</a>
        </div>
      </div>
    </div>
  `
})
export class KisanFormComponent implements OnInit {
  name = ''; photoUrl = ''; phoneNumber = '';
  loading = false; isEdit = false; editId: number | null = null;

  constructor(private kisanService: KisanService, private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true; this.editId = +id;
      this.kisanService.getById(this.editId).subscribe((k: Kisan) => {
        this.name = k.name; this.photoUrl = k.photoUrl; this.phoneNumber = k.phoneNumber;
      });
    }
  }

  save() {
    this.loading = true;
    const dto = { name: this.name, photoUrl: this.photoUrl, phoneNumber: this.phoneNumber };
    const call = this.isEdit ? this.kisanService.update(this.editId!, dto) : this.kisanService.create(dto);
    call.subscribe({ next: () => this.router.navigate(['/kisan']), error: () => this.loading = false });
  }
}