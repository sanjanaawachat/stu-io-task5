import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StuDasshboardComponent } from './stu-dasshboard.component';

describe('StuDasshboardComponent', () => {
  let component: StuDasshboardComponent;
  let fixture: ComponentFixture<StuDasshboardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ StuDasshboardComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StuDasshboardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
