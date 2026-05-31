import { Component, OnInit } from '@angular/core';
import { posts } from '../../consts/posts';
import { Ipost } from '../../modules/posts';
import { PostService } from '../../services/post.service';

@Component({
  selector: 'app-post-dashboard5',
  templateUrl: './post-dashboard5.component.html',
  styleUrls: ['./post-dashboard5.component.scss']
})
export class PostDashboard5Component implements OnInit {
  

  postArr :Ipost[] = posts

  constructor(private postserv : PostService) { }

  ngOnInit(): void {
  }


  OnNewPost(post : Ipost){
    this.postArr.unshift(post)

    this.postserv.OpenSnackbar(`${post.title} is Created Successfully...`)
  }


  Getedit !: Ipost
  OnEdit(post : Ipost){
    this.Getedit = post
  }


  Onupdate(post : Ipost){
    let uid = this.postArr.findIndex(t => t.id === post.id)
    this.postArr[uid]=post

    this.postserv.OpenSnackbar(`${post.title} is Updated Successfully...`)
  }


  OnRemove(postid : number){
    let rid = this.postArr.findIndex(t=> t.id === postid)
    this.postArr.splice(rid,1)

    this.postserv.OpenSnackbar(`${postid} is Removed Successfullyu....`)
  }

 
}
