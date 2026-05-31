import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PostForm5Component } from './post-form5.component';

describe('PostForm5Component', () => {
  let component: PostForm5Component;
  let fixture: ComponentFixture<PostForm5Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PostForm5Component ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PostForm5Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
