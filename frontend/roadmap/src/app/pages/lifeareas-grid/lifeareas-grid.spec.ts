import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LifeareasGrid } from './lifeareas-grid';

describe('LifeareasGrid', () => {
  let component: LifeareasGrid;
  let fixture: ComponentFixture<LifeareasGrid>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LifeareasGrid],
    }).compileComponents();

    fixture = TestBed.createComponent(LifeareasGrid);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
