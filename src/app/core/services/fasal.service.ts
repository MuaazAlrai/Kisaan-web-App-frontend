import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Fasal, FasalDto } from '../models/fasal.model';

@Injectable({ providedIn: 'root' })
export class FasalService {
  private apiUrl = 'http://localhost:5086/api/Fasal';
                 
  constructor(private http: HttpClient) {}

  getAll(): Observable<Fasal[]> { return this.http.get<Fasal[]>(this.apiUrl); }
  getById(id: number): Observable<Fasal> { return this.http.get<Fasal>(`${this.apiUrl}/${id}`); }
  create(dto: FasalDto): Observable<Fasal> { return this.http.post<Fasal>(this.apiUrl, dto); }
  update(id: number, dto: FasalDto): Observable<Fasal> { return this.http.put<Fasal>(`${this.apiUrl}/${id}`, dto); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}