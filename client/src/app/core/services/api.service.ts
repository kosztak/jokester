import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Joke } from '../models/joke';

@Injectable({
  providedIn: 'root',
})
export class ApiService {
  private baseUrl = `${environment.apiUrl}/jokes`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<Joke[]> {
    return this.http.get<Joke[]>(this.baseUrl);
  }

  getJokesByUser(): Observable<Joke[]> {
    return this.http.get<Joke[]>(`${this.baseUrl}/user`);
  }

  getById(id: number): Observable<Joke> {
    return this.http.get<Joke>(`${this.baseUrl}/${id}`);
  }

  create(joke: Partial<Joke>): Observable<Joke> {
    return this.http.post<Joke>(this.baseUrl, joke);
  }

  update(id: number, joke: Partial<Joke>): Observable<Joke> {
    return this.http.put<Joke>(`${this.baseUrl}/${id}`, joke);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/${id}`);
  }
}
