import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <--- IMPORTA ESTO
import { LoginComponent } from './pages/login/login';

@NgModule({
  declarations: [LoginComponent],
  imports: [
    CommonModule,
    FormsModule // <--- AGREGA ESTO AQUÍ
  ]
})
export class AuthModule { }