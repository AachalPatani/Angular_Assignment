import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { LoginPg } from './login-pg';

describe('LoginPg', () => {
  let component: LoginPg;
  let fixture: ComponentFixture<LoginPg>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPg],
      providers: [provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPg);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
