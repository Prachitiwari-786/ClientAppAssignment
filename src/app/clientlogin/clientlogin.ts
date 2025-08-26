import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-clientlogin',
  standalone: false,
  templateUrl: './clientlogin.html',
  styleUrl: './clientlogin.css'
})
export class Clientlogin {

  email: string = '';
  password: string = '';
  message: string = '';
  failedmessage: string = '';

  constructor(private http: HttpClient, private router: Router) {

  }

  login(loginForm: any) {
    const loginData = {
      email: this.email,
      password: this.password
    };
    console.log("username password ", this.email, this.password);
    
    this.http.post('http://localhost:3000/checkcredentials', loginData)
      .subscribe(
        (response: any) => {
          this.message = response.message;
          console.log('Full login response:', response);
          console.log(this.message);
          if (response.success) {
            sessionStorage.setItem('userEmail', this.email); // persists until browser/tab is closed
            console.log("email from session storage :- "+ sessionStorage.getItem('userEmail'));
            this.router.navigate(['/mschedule']);  
          }
          else {
            this.failedmessage = 'Login failed. Please check your credentials.';
          }
          // ✅ Clear the input fields
          loginForm.resetForm();
        },
        (error) => {
          console.error('Error in login', error);
        }
      );
  }
}
