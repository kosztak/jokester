import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { BehaviorSubject, tap } from 'rxjs';
import { User } from '../models/user';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private baseUrl = `${environment.apiUrl}/auth`;
  private currentUserSubject = new BehaviorSubject<User | null>(this.getStoredUser());
  currentUser$ = this.currentUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  register(username: string, password: string) {
    return this.http
      .post<User>(`${this.baseUrl}/register`, { username, password })
      .pipe(tap((user) => this.storeUser(user)));
  }

  login(username: string, password: string) {
    return this.http
      .post<User>(`${this.baseUrl}/login`, { username, password })
      .pipe(tap((user) => this.storeUser(user)));
  }

  logout() {
    localStorage.removeItem('user');
    this.currentUserSubject.next(null);
  }

  private storeUser(user: User) {
    localStorage.setItem('user', JSON.stringify(user));
    this.currentUserSubject.next(user);
  }

  getStoredUser(): User | null {
    const userJson = localStorage.getItem('user');
    return userJson ? (JSON.parse(userJson) as User) : null;
  }

  getToken(): string | null {
    return this.currentUserSubject.value?.token ?? null;
  }
}
