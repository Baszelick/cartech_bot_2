import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AccessoriesQueue } from './accessories-queue';

describe('AccessoriesQueue', () => {
  let component: AccessoriesQueue;
  let fixture: ComponentFixture<AccessoriesQueue>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AccessoriesQueue],
    }).compileComponents();

    fixture = TestBed.createComponent(AccessoriesQueue);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
