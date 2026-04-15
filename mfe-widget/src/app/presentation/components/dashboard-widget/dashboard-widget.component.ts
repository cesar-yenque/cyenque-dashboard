import {
  Component,
  inject,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardFacade } from '../../facade/dashboard.facade';

@Component({
  selector: 'dashboard-widget',
  standalone: true,
  imports: [CommonModule],
  templateUrl: 'dashboard-widget.component.html',
  styleUrl: 'dashboard-widget.component.css'
})
export class DashboardWidgetComponent {

  facade = inject(DashboardFacade);
  store = this.facade.store;

  city = signal('Lima');

  search() {
    this.facade.load(this.city());
  }

  reload() {
    this.facade.load(this.city());
  }

  ngOnInit() {
    this.search();
  }

  formatTime(isoString: string): string {
    return new Date(isoString).toLocaleTimeString('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  formatLastUpdated(date: Date): string {
    return date.toLocaleTimeString('es-PE', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    });
  }

  formatVolume(vol: number | null): string {
    if (!vol) return 'N/A';
    if (vol >= 1_000_000_000) return `$${(vol / 1_000_000_000).toFixed(1)}B`;
    if (vol >= 1_000_000) return `$${(vol / 1_000_000).toFixed(1)}M`;
    return `$${vol.toLocaleString()}`;
  }
}