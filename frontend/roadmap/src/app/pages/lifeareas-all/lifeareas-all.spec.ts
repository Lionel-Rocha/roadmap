import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LifeareasAll } from './lifeareas-all';

describe('LifeareasAll', () => {
  let component: LifeareasAll;
  let fixture: ComponentFixture<LifeareasAll>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifeareasAll],
    }).compileComponents();

    fixture = TestBed.createComponent(LifeareasAll);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
