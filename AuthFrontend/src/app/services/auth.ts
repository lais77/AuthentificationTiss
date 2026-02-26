import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = 'https://localhost:7193/api/auth';

  constructor(private http: HttpClient, private router: Router) {}

  register(user: any) {
  return this.http.post(`${this.apiUrl}/register`, user, { responseType: 'text' });
}

  login(credentials: any) {
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }

  setUser(user: any) {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }

  getUser() {
    return JSON.parse(localStorage.getItem('currentUser') || 'null');
  }

  logout() {
    localStorage.removeItem('currentUser');
    this.router.navigate(['/login']);
  }

  isLoggedIn() {
    return this.getUser() !== null;
  }
}