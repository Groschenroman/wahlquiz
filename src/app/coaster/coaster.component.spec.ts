import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CoasterComponent } from './coaster.component';

describe('CoasterComponent', () => {
  let component: CoasterComponent;
  let fixture: ComponentFixture<CoasterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CoasterComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(CoasterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
