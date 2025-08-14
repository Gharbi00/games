import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DropMerge } from './drop-merge';

describe('DropMerge', () => {
  let component: DropMerge;
  let fixture: ComponentFixture<DropMerge>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DropMerge]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DropMerge);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
