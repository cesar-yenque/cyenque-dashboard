import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class DashboardApi {

  private http = inject(HttpClient);

  get(city: string) {
    return this.http.get<any>(
      `http://localhost:3000/api/dashboard-widget?city=${city}`
    );
  }
}