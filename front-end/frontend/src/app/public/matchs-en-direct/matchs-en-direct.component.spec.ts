import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MatchsEnDirectComponent } from './matchs-en-direct.component';

describe('MatchsEnDirectComponent', () => {
  let component: MatchsEnDirectComponent;
  let fixture: ComponentFixture<MatchsEnDirectComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MatchsEnDirectComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MatchsEnDirectComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
