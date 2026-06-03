import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Kisan, KisanDto } from '../models/kisan.model';

@Injectable({ providedIn: 'root' })
export class KisanService {
  private apiUrl = 'http://localhost:5086/api/Kisan';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Kisan[]> { return this.http.get<Kisan[]>(this.apiUrl); }
  getById(id: number): Observable<Kisan> { return this.http.get<Kisan>(`${this.apiUrl}/${id}`); }
  create(dto: KisanDto): Observable<Kisan> { return this.http.post<Kisan>(this.apiUrl, dto); }
  update(id: number, dto: KisanDto): Observable<Kisan> { return this.http.put<Kisan>(`${this.apiUrl}/${id}`, dto); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}