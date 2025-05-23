import { Injectable } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
  const loggedIn = localStorage.getItem('loggedIn') === 'true';
  const userData = localStorage.getItem('user');
  const requiredRole = route.data['role'];

  if (loggedIn && userData) {
    const user = JSON.parse(userData);

    // ✅ l'utilisateur a le bon rôle
    if (!requiredRole || user.role === requiredRole) {
      return true;
    }

    // ⚠️ l'utilisateur est connecté mais pas autorisé à cette route
    this.router.navigate(['/matchs-en-direct']);
    return false;
  }

  // ❌ utilisateur non connecté
  this.router.navigate(['/login']);
  return false;
}

}
