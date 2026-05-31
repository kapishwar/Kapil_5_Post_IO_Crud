import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { PostService } from '../../services/post.service';
import { Ipost } from '../../modules/posts';

@Component({
  selector: 'app-post-form5',
  templateUrl: './post-form5.component.html',
  styleUrls: ['./post-form5.component.scss']
})
export class PostForm5Component implements OnInit , OnChanges{

  isEditMode : boolean =false


  @ViewChild('postform5') postform5 !: NgForm
  @Output() NewPost = new EventEmitter<Ipost>()
  @Input() EditPost  !: Ipost
  @Output() UpdateObj = new EventEmitter<Ipost>()



  constructor(private postserv : PostService) { }

  ngOnInit(): void {
  }
  

  Onsumbit(){
    if(this.postform5.valid){
      let newObj : Ipost = {
        ...this.postform5.value,
        id:this.postserv.UUID()
      }
      this.NewPost.emit(newObj)
      this.postform5.reset()
    }
  }


  ngOnChanges(changes: SimpleChanges): void {
    if(changes['EditPost'].currentValue){
      this.postform5.form.patchValue(this.EditPost)
      this.isEditMode=true
    }
  }

  OnUpdate(){
    if(this.postform5.valid){
      let Uob : Ipost ={
        ...this.postform5.value,
        id:this.EditPost.id
      }

      this.UpdateObj.emit(Uob)
      this.postform5.reset()
      this.isEditMode=false

    }
  }
}
