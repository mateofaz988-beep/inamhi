import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-tabla-empleados',
  standalone: false, // Manteniéndolo según tu requerimiento
  templateUrl: './tabla-empleados.html',
  styleUrls: ['./tabla-empleados.scss']
})
export class TablaEmpleadosComponent implements OnInit {
  
  personal: any[] = [];
  personalFiltrado: any[] = [];
  searchText: string = '';

  constructor(
    private http: HttpClient, 
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.obtenerDatos();
  }

  obtenerDatos() {
    this.http.get<any[]>('http://localhost:5000/api/personal')
      .subscribe({
        next: (data) => {
          this.personal = data;
          this.personalFiltrado = data;
          this.cdr.detectChanges();
        },
        error: (error) => {
          console.error("Error al conectar con Flask:", error);
        }
      });
  }

  buscar(): void {
    const termino = this.searchText.toLowerCase().trim();
    
    if (!termino) {
      this.personalFiltrado = [...this.personal];
      return;
    }

    this.personalFiltrado = this.personal.filter(empleado => {
      // Convertimos a string y validamos existencia para evitar errores de undefined
      const nro = empleado.nro ? empleado.nro.toString().toLowerCase() : '';
      const nombres = empleado.nombres ? empleado.nombres.toLowerCase() : '';
      const cedula = empleado.cedula ? empleado.cedula.toString().toLowerCase() : '';
      const cargo = empleado.cargo ? empleado.cargo.toLowerCase() : '';

      return (
        nro.includes(termino) || 
        nombres.includes(termino) || 
        cedula.includes(termino) ||
        cargo.includes(termino)
      );
    });
  }
}