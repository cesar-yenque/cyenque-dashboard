import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class DashboardApiService {
  private url = 'http://localhost:3000/api/dashboard-widget';

  constructor(private http: HttpClient) { }

  getData(city: string) {
    return this.http.get<any>(`${this.url}?city=${city}`);
  }
}