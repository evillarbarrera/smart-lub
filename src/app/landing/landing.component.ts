import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { getProducts, getBrands } from '../data';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-landing',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './landing.component.html'
})
export class LandingComponent implements OnInit {
  activeTab = 'TODOS';
  products: any[] = [];
  brands: any[] = [];

  formNombre = '';
  formEmail = '';
  formAsunto = '';
  formMensaje = '';

  constructor(private sanitizer: DomSanitizer) {}

  ngOnInit() {
    this.products = getProducts(this.sanitizer).slice(0, 4);
    this.brands = getBrands(this.sanitizer);
  }

  enviarContacto(event: Event) {
    event.preventDefault();
    if (!this.formNombre.trim() || !this.formEmail.trim() || !this.formMensaje.trim()) {
      alert('Por favor complete los campos obligatorios (Nombre, Email y Mensaje).');
      return;
    }
    const subject = encodeURIComponent(this.formAsunto.trim() || 'Consulta desde la web Smart-Lub');
    const body = encodeURIComponent(
      `Hola, me pongo en contacto a través del sitio web:\n\n` +
      `Nombre: ${this.formNombre}\n` +
      `Email: ${this.formEmail}\n\n` +
      `Mensaje:\n${this.formMensaje}`
    );
    window.location.href = `mailto:ventas@smart-lub.cl?subject=${subject}&body=${body}`;
  }
}
