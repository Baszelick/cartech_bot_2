import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DeliverySchedule } from './delivery-schedule';

describe('DeliverySchedule', () => {
  let component: DeliverySchedule;
  let fixture: ComponentFixture<DeliverySchedule>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DeliverySchedule],
    }).compileComponents();

    fixture = TestBed.createComponent(DeliverySchedule);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
