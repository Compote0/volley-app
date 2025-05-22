import { AuthService } from './../../services/auth.service';
import { Component, Inject } from '@angular/core';
import { Router } from '@angular/router';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: '../login/login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = 'Login ou mot de passe incorrect';

  constructor(
    private fb: FormBuilder,
    @Inject(AuthService) private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
    });
  }

  loginFailed = false;

  onSubmit() {
    const { username, password } = this.loginForm.value;

    this.authService.login(username, password).subscribe({
      next: (response) => {
        console.log('Réponse backend :', response); // OK ici

        const user = {
          username: response.username,
          role: response.role
        };

        localStorage.setItem('loggedIn', 'true');
        localStorage.setItem('user', JSON.stringify(user)); // 🟢 ici on stringify bien

        this.loginFailed = false;
        this.router.navigate(['/matchs']);
      },
      error: () => {
        this.loginFailed = true;
      }
    });
  }

}
