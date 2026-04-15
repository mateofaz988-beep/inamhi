import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-tabla-empleados',
  templateUrl: './tabla-empleados.html',
  styleUrls: ['./tabla-empleados.scss'], // O .css según tu proyecto
  standalone: false // <-- ASEGÚRATE DE QUE ESTÉ EN FALSE O NO ESTÉ
})
export class TablaEmpleadosComponent implements OnInit {

  // Lista de personal basada en el reporte de abril 2026
  personal = [
    { 
      cedula: '1720989092', 
      nombre: 'GAMBOA ORTEGA SARA ISABEL', 
      cargo: 'SERVIDOR PUBLICO DE APOYO 3', 
      proceso: 'DIRECCIÓN EJECUTIVA' 
    },
    { 
      cedula: '1713327391', 
      nombre: 'TOAPANTA SIMBAÑA ERIKA CECILIA', 
      cargo: 'SERVIDOR PUBLICO DE APOYO 3', 
      proceso: 'DIRECCIÓN EJECUTIVA' 
    },
    { 
      cedula: '0602980757', 
      nombre: 'VALLADARES TRIVIÑO EDWIN JAVIER', 
      cargo: 'SERVIDOR PUBLICO 3', 
      proceso: 'DIRECCIÓN DE GESTIÓN DE REDES E INFRAESTRUCTURA' 
    },
    { 
      cedula: '1713430344', 
      nombre: 'ACOSTA GUACHAN MARIA ELENA', 
      cargo: 'SERVIDOR PUBLICO DE APOYO 4', 
      proceso: 'DIRECCIÓN DE GESTIÓN DE METEOROLOGÍA' 
    }
  ];

  // Variable para el filtro de búsqueda
  filtroBusqueda: string = '';

  constructor() { }

  ngOnInit(): void {
    console.log('Tabla de empleados cargada con ' + this.personal.length + ' registros.');
  }

  // Método opcional para filtrar (si decides implementarlo luego)
  get personalFiltrado() {
    return this.personal.filter(p => 
      p.nombre.toLowerCase().includes(this.filtroBusqueda.toLowerCase()) ||
      p.cedula.includes(this.filtroBusqueda)
    );
  }

}