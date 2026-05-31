import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostDashboard5Component } from './post-dashboard5.component';

describe('PostDashboard5Component', () => {
  let component: PostDashboard5Component;
  let fixture: ComponentFixture<PostDashboard5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostDashboard5Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostDashboard5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
