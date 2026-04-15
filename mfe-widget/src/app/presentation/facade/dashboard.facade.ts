import { Injectable } from "@angular/core";
import { GetDashboardUseCase } from "../../application/use-cases/get-dashboard.use-case";
import { createDashboardStore } from "../store/dashboard.store";

@Injectable({ providedIn: 'root' })
export class DashboardFacade {

  private useCase = new GetDashboardUseCase();
  store = createDashboardStore();

  load(city: string) {

    this.store.setLoading();

    this.useCase.execute(city).subscribe({
      next: ({ data, errors }) => {
        this.store.setData(data, errors);
      },

      error: () => {
        this.store.setError('Error conectando con el BFF');
      }
    });
  }
}