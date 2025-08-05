import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UnpaidOrderComponent } from './unpaid-order.component';

describe('UnpaidOrderComponent', () => {
  let component: UnpaidOrderComponent;
  let fixture: ComponentFixture<UnpaidOrderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UnpaidOrderComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UnpaidOrderComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
