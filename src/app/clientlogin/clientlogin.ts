import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-clientlogin',
  standalone: false,
  templateUrl: './clientlogin.html',
  styleUrl: './clientlogin.css'
})
export class Clientlogin {
 constructor(private http: HttpClient) {

  }
  login(){

  };

}
