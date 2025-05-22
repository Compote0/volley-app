import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchsTerminesComponent } from './matchs-termines.component';

describe('MatchsTerminesComponent', () => {
  let component: MatchsTerminesComponent;
  let fixture: ComponentFixture<MatchsTerminesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchsTerminesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatchsTerminesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
