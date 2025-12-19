import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-example',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './example.component.html',
  styleUrl: './example.component.css'
})
export class ExampleComponent {
// num:number=100;
// name:string="Abhinav";
// check:boolean=true;
// names="Abhi";
// dclass="danger";
// buttonstatus="Button Not Clicked";
// msg:string="";
// checkstatus:boolean=true;
// display2(){
//   this.checkstatus=false;
// }
// display1(){
//   this.buttonstatus="Button clicked";
// }
// display(){
//   return "Welcome...."+this.name;
// }


// stlist=[
//   {id:1,name:"Abhinav",mark:94},
//   {id:2,name:"Rohan",mark:43},
//   {id:3,name:"Sohan",mark:22},
//   {id:4,name:"Mohan",mark:21}
// ]

today=new Date().getDay();
amount:number=4500;
}
