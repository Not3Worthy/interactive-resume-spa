import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WorkSummary } from './work-summary';

describe('WorkSummary', () => {
  let component: WorkSummary;
  let fixture: ComponentFixture<WorkSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WorkSummary],
    }).compileComponents();

    fixture = TestBed.createComponent(WorkSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
