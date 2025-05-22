import { AuthService } from './../../services/auth.service';
import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule], // 👈 ici !
  templateUrl: '../login/login.component.html',
  styleUrls: ['./login.component.css']
 
})
export class LoginComponent {
  loginForm: FormGroup;
  errorMessage: string = 'Login ou mot de passe incorrect';

  constructor(private fb: FormBuilder, @Inject(AuthService) private authService: AuthService) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
    const { username, password } = this.loginForm.value;
    this.authService.login(username, password).subscribe({
      next: (res) => {
        // gérer succès : par exemple, rediriger vers dashboard matches
        console.log('Login réussi', res);
      },
      error: (err) => {
        this.errorMessage = 'Login ou mot de passe incorrect';
      }
    });
  }
}
