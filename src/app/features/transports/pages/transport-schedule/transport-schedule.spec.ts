import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransportSchedule } from './transport-schedule';

describe('TransportSchedule', () => {
  let component: TransportSchedule;
  let fixture: ComponentFixture<TransportSchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TransportSchedule],
    }).compileComponents();

    fixture = TestBed.createComponent(TransportSchedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
