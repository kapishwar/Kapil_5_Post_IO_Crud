import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Ipost } from '../../modules/posts';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-post-card5',
  templateUrl: './post-card5.component.html',
  styleUrls: ['./post-card5.component.scss']
})
export class PostCard5Component implements OnInit {
  

  @Input() Post !: Ipost
  @Output() EdiObj = new EventEmitter<Ipost>()
  @Output() Removeid = new EventEmitter<number>()

  

  constructor(private dilog : MatDialog) { }

  ngOnInit(): void {
  }


   OnEdit(post:Ipost){
    this.EdiObj.emit(post)
  }


  OnREmove(postid:number){

    let config = new MatDialogConfig()
    config.width='300px'
    config.disableClose=true
    config.data=`Are you sure to remove post`

    let mat = this.dilog.open(GetConfirmComponent,config)

    mat.afterClosed()
    .subscribe(isconfirm=>{
      if(isconfirm===true){
        this.Removeid.emit(postid)
      }
    })
  }
}
