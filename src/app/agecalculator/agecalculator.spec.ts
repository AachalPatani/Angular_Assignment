import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Agecalculator } from './agecalculator';

describe('Agecalculator', () => {
  let component: Agecalculator;
  let fixture: ComponentFixture<Agecalculator>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Agecalculator],
    }).compileComponents();

    fixture = TestBed.createComponent(Agecalculator);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
