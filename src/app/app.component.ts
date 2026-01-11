import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})


export class AppComponent implements OnInit {
 

ngOnInit(): void {
   
}
@ViewChild('signupform')signupform!: NgForm

  title = 'tdform';

  mocArr=[{
    contactMode : 'emial',id: '3456jfh'
  },
  {
    contactMode: 'phone', id: '789dfsdf'
  }
]

userDetails = {
  userName : 'iamjhondoe',
  email: 'jh@gmail.com',
  secrateQuestion: 'favbook',
  answer: 'the thots',
  isSubscribe: true,
  modeofContact: 'phone'
}


    patchData(){
      this.signupform.form.patchValue(this.userDetails)
    }
  
}


