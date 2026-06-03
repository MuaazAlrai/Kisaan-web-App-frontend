import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterModule],
  template: `
    <aside style="width:220px; min-height:calc(100vh - 60px); background:#1a3a2a;">
      <ul class="nav flex-column gap-1 p-3 mt-2">
        <li class="nav-item">
          <a routerLink="/dashboard" routerLinkActive="active-link"
             class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded">
            <i class="bi bi-grid-fill"></i> Dashboard
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/kisan" routerLinkActive="active-link"
             class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded">
            <i class="bi bi-people-fill"></i> Kisaan
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/fasal" routerLinkActive="active-link"
             class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded">
            <i class="bi bi-flower2"></i> Fasal
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/ozar" routerLinkActive="active-link"
             class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded">
            <i class="bi bi-tools"></i> Ozar
          </a>
        </li>
        <li class="nav-item">
          <a routerLink="/zameen" routerLinkActive="active-link"
             class="nav-link text-white d-flex align-items-center gap-2 px-3 py-2 rounded">
            <i class="bi bi-map-fill"></i> Zameen
          </a>
        </li>
      </ul>
    </aside>
  `
})
export class SidebarComponent {}