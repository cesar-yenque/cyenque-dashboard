import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DashboardWidgetComponent } from './dashboard-widget.component';
import { DashboardFacade } from '../../facade/dashboard.facade';

describe('DashboardWidgetComponent', () => {

  let component: DashboardWidgetComponent;
  let fixture: ComponentFixture<DashboardWidgetComponent>;

  const mockFacade = {
    store: {
      isLoading: () => false,
      data: () => ({ city: 'Lima', temperature: 22, btcPrice: 70000 }),
      error: () => null,
      state: () => ({ partialErrors: [] })
    },
    load: jest.fn()
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DashboardWidgetComponent],
      providers: [
        { provide: DashboardFacade, useValue: mockFacade }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DashboardWidgetComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should render city', () => {
    const compiled = fixture.nativeElement;
    expect(compiled.textContent).toContain('Lima');
  });

  it('should call load on init', () => {
    expect(mockFacade.load).toHaveBeenCalled();
  });

  it('should trigger search', () => {
    component.city.set('Cusco');
    component.search();

    expect(mockFacade.load).toHaveBeenCalledWith('Cusco');
  });

});