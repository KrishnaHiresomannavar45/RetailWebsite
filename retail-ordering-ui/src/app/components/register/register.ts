import { Component } from '@angular/core';

import { FormsModule } from '@angular/forms';

import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  imports: [FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {

  registerData = {

    name: '',
    email: '',
    password: ''

  };

  constructor(private authService: AuthService) {}

  register() {

    this.authService
      .register(this.registerData)
      .subscribe({

        next: (response:any) => {

          alert('Registration Success');

          console.log(response);

        },

        error: (error:any) => {

          alert('Registration Failed');

          console.log(error);

        }

      });

  }

}