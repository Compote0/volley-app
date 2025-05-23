import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { CanActivate, Router, ActivatedRouteSnapshot } from '@angular/router';
import { isPlatformBrowser } from '@angular/common';

@Injectable({
  providedIn: 'root',
})
export class AuthGuard implements CanActivate {
  constructor(
    private router: Router,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    if (!isPlatformBrowser(this.platformId)) {
      return false;
    }

    const loggedIn = localStorage.getItem('loggedIn') === 'true';
    const userData = localStorage.getItem('user');
    const requiredRole = route.data['role'];

    if (loggedIn && userData) {
      const user = JSON.parse(userData);

      if (!requiredRole || user.role === requiredRole) {
        return true;
      }

      this.router.navigate(['/matchs-en-direct']);
      return false;
    }

    this.router.navigate(['/login']);
    return false;
  }
}
