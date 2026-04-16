import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  standalone: false
})
export class LoginComponent {
  username = '';
  password = '';

  constructor(private router: Router) {}

  onLogin() {
    console.log('Intentando iniciar sesión con:', this.username);
    
    // Lógica de acceso: admin para gestión, cualquier otro para consulta
    if (this.username === 'admin' && this.password === 'admin123') {
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.router.navigate(['/visitante/inicio']);
    }
  }
}