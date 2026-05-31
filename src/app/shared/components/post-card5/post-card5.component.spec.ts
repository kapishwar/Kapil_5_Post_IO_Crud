import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostCard5Component } from './post-card5.component';

describe('PostCard5Component', () => {
  let component: PostCard5Component;
  let fixture: ComponentFixture<PostCard5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostCard5Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostCard5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
