import { Component } from "@angular/core";
import { DashboardWidgetComponent } from "./presentation/components/dashboard-widget/dashboard-widget.component";

@Component({
  standalone: true,
  selector: 'app-root',
  imports: [DashboardWidgetComponent],
  template: `<dashboard-widget />`
})
export class AppComponent { }