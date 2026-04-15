import { TestBed } from '@angular/core/testing';
import { DashboardFacade } from './dashboard.facade';
import { DASHBOARD_REPOSITORY } from '../../domain/repositories/dashboard.repository';

describe('DashboardFacade', () => {

  let facade: DashboardFacade;

  const mockRepo = {
    getDashboard: jest.fn()
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        DashboardFacade,
        {
          provide: DASHBOARD_REPOSITORY,
          useValue: mockRepo
        }
      ]
    });

    facade = TestBed.inject(DashboardFacade);
  });

  it('should create facade', () => {
    expect(facade).toBeTruthy();
  });

});