import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  count = 0;
  
  // handleIncerement(){
  //   this.count = this.count+1;
  // }

  // handleDecrement(){
  //   this.count = this.count-1;
  // }

  handleCounter(val: string){
    if(val== '-' && this.count>=1){
      this.count = this.count-1;
    }
    else if(val== '+'){
      this.count = this.count+1;
    }
    else{
      this.count = 0;
    }
  }
}
