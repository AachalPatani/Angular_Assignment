import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DoyOfWeek } from './doy-of-week';

describe('DoyOfWeek', () => {
  let component: DoyOfWeek;
  let fixture: ComponentFixture<DoyOfWeek>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoyOfWeek],
    }).compileComponents();

    fixture = TestBed.createComponent(DoyOfWeek);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
