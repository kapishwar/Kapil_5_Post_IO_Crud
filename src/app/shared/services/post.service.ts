import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class PostService {

  constructor(private snackbar : MatSnackBar) { }


  OpenSnackbar(msg:string){
    this.snackbar.open(msg,'close',{
      duration:3000,
      verticalPosition:'top',
      horizontalPosition:'center'
    })
  }

  UUID(){
    return Date.now()
  }
}
