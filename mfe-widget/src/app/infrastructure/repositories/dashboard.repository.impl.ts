import { inject, Injectable } from "@angular/core";
import { DashboardApi } from "../api/dashboard.api";
import { DashboardRepository } from "../../domain/repositories/dashboard.repository";
import { DashboardMapper } from "../../application/mappers/dashboard.mapper";
import { map } from "rxjs/operators";

@Injectable()
export class DashboardRepositoryImpl implements DashboardRepository {

  private api = inject(DashboardApi);

  getDashboard(city: string) {
    return this.api.get(city).pipe(
      map((res: any) => ({
        data: DashboardMapper.toDomain(res),
        errors: DashboardMapper.extractErrors(res)
      }))
    );
  }
}