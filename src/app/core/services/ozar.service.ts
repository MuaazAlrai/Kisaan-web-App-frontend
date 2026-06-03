import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Ozar, OzarDto } from '../models/ozar.model';

@Injectable({ providedIn: 'root' })
export class OzarService {
  private apiUrl = 'http://localhost:5086/api/Ozar';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Ozar[]> { return this.http.get<Ozar[]>(this.apiUrl); }
  getById(id: number): Observable<Ozar> { return this.http.get<Ozar>(`${this.apiUrl}/${id}`); }
  create(dto: OzarDto): Observable<Ozar> { return this.http.post<Ozar>(this.apiUrl, dto); }
  update(id: number, dto: OzarDto): Observable<Ozar> { return this.http.put<Ozar>(`${this.apiUrl}/${id}`, dto); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}