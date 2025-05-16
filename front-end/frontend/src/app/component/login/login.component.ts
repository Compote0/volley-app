import { Component } from '@angular/core';
import { AuthService } from '../../service/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
  <form (submit)="onSubmit()">
    <input type="text" placeholder="Username" [(ngModel)]="username" name="username" required />
    <input type="password" placeholder="Password" [(ngModel)]="password" name="password" required />
    <button type="submit">Se connecter</button>
    <p *ngIf="errorMsg" style="color:red;">{{errorMsg}}</p>
  </form>
  `
})
export class LoginComponent {
  username = '';
  password = '';
  errorMsg = '';

  constructor(private authService: AuthService) {}

  onSubmit() {
    this.authService.login(this.username, this.password).subscribe({
      next: (response) => {
        if (response.status === 200) {
          this.authService.setLoggedIn(true);
          this.errorMsg = '';
          alert('Connexion réussie !');
          // ici tu peux router vers la page admin par exemple
        }
      },
      error: () => {
        this.errorMsg = 'Échec de la connexion, vérifiez vos identifiants.';
        this.authService.setLoggedIn(false);
      }
    });
  }
}
