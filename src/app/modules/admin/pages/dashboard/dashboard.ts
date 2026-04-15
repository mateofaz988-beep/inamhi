import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.scss'],
  standalone: false // <--- CRÍTICO: Debe estar en false
})
export class DashboardComponent implements OnInit {

  // DECLARACIÓN DE LA VARIABLE (Esto soluciona el error de la línea 5)
  adminName: string = 'Adrian'; 

  constructor() { }

  ngOnInit(): void {
  }

}