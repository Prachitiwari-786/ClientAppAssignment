import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';

@Component({
  selector: 'app-clientregistration',
  standalone: false,
  templateUrl: './clientregistration.html',
  styleUrl: './clientregistration.css'
})
export class Clientregistration {
  name: string = '';
  email: string = '';
  address: string = '';
  password: string = '';
  message: string = '';

  constructor(private http: HttpClient) {

  }

  addClient() {
    const clientData={
      name: this.name,
      email: this.email,
      address: this.address,
      password: this.password
    };

  this.http.post('http://localhost:3000/addClient',clientData)
      .subscribe(
        (response:any)=>{this.message=response.message},
        (error)=>{console.error('error adding the client', error);}
      )
    }
}
