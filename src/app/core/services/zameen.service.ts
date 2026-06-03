import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Zameen, ZameenDto } from '../models/zameen.model';

@Injectable({ providedIn: 'root' })
export class ZameenService {
  private apiUrl = 'http://localhost:5086/api/Zameen';
  constructor(private http: HttpClient) {}

  getAll(): Observable<Zameen[]> { return this.http.get<Zameen[]>(this.apiUrl); }
  create(dto: ZameenDto): Observable<Zameen> { return this.http.post<Zameen>(this.apiUrl, dto); }
  delete(id: number): Observable<any> { return this.http.delete(`${this.apiUrl}/${id}`); }
}