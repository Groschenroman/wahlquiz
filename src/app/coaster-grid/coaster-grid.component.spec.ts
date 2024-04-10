import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoasterGridComponent } from './coaster-grid.component';

describe('CoasterGridComponent', () => {
  let component: CoasterGridComponent;
  let fixture: ComponentFixture<CoasterGridComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoasterGridComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CoasterGridComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
