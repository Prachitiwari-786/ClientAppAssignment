import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';

@Component({
  selector: 'app-clientregistration',
  standalone: false,
  templateUrl: './clientregistration.html',
  styleUrls: ['./clientregistration.css']
})
export class Clientregistration {
  name: string = '';
  email: string = '';
  address: string = '';
  password: string = '';
  message: string = '';
  repeatPassword: string = '';

  constructor(private http: HttpClient) {

  }

  async addClient(clientForm: NgForm) {
    const clientData = {
      name: this.name,
      email: this.email,
      address: this.address,
      password: this.password
    };
    //password check
    if (clientForm.valid) {
      if (this.password !== this.repeatPassword) {
        console.log("Passwords - ", this.password, this.repeatPassword);
        alert("Passwords do not match!");
        return;
      }
      //email exist check
      /*const emailExists = await this.checkEmailExists(this.email);
      if (emailExists) {
        alert("Email already exists. Please use a different one.");
        return;
      }*/
      //name validation
      /*if (this.isInvalidName(this.name)) {
        alert("Name cannot be a sequence like 'abc' or '123', or only special characters.");
        return;
      }
      //address validation
      /*if (!this.address || this.address.trim().length === 0) {
        alert("Address is required.");
        return;
      }
      const addressRegex = /^[a-zA-Z0-9\s,.-]{10,}$/;
      if (!addressRegex.test(this.address)) {
        alert("Please enter a valid address with at least 10 characters.");
        return;
      }
      

      //password validation
      if (!this.isStrongPassword(this.password)) {
        console.log("password enter is :- "+this.password);
        alert("Password must be alphanumeric with one uppercase letter, one number, one special character, and must not contain common sequences or keywords.");
        return;
      }
      */
      console.log("Client Data in registration:", clientData);
      this.http.post('http://localhost:3000/addClient', clientData)
        .subscribe(
          (response: any) => {
            this.message = response.message;

            // ✅ Clear the input fields
            //clientForm.resetForm();
          },
          (error) => {
            console.error('Error adding the client', error);
          }
        );
    }
  }
  //email exist check
  /*  checkEmailExists(email: string): Promise<boolean> {
      return this.http.get<boolean>(`http://localhost:3000/checkEmail?email=${email}`)
        .toPromise()
        .then(result => result !== undefined ? result : false);
    }*/
  //Is name valid
  /*isInvalidName(name: string): boolean {
    const sequenceRegex = /(abc|123)/i;
    const specialCharOnlyRegex = /^[^a-zA-Z0-9]+$/;
    return sequenceRegex.test(name) || specialCharOnlyRegex.test(name);
  }

  //strong password check
  isStrongPassword(password: string): boolean {
    const strongRegex = /^(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;
    const forbiddenPatterns = /(password@123|newuser@123|12345)/i;
    const sequenceRegex = /(abc|123)/i;

    return strongRegex.test(password) && !forbiddenPatterns.test(password) && !sequenceRegex.test(password);
  }*/


}
