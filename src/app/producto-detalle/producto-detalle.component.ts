import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { DomSanitizer } from '@angular/platform-browser';
import { ActivatedRoute, RouterModule, Router } from '@angular/router';
import { getProducts } from '../data';

@Component({
  selector: 'app-producto-detalle',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './producto-detalle.component.html',
  styleUrls: []
})
export class ProductoDetalleComponent implements OnInit {
  product: any = null;
  mostrarFormulario = false;
  cotizacionEnviada = false;
  formError = false;

  formNombre = '';
  formEmail = '';
  formTelefono = '';
  formMensaje = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private sanitizer: DomSanitizer
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    const products = getProducts(this.sanitizer);
    this.product = products.find(p => p.id === id);

    if (!this.product) {
      this.router.navigate(['/productos']);
    }
  }

  enviarCotizacion() {
    if (!this.formNombre.trim() || !this.formEmail.trim() || !this.formTelefono.trim()) {
      this.formError = true;
      return;
    }
    this.formError = false;

    const subject = encodeURIComponent(`Cotización de ${this.product.name}`);
    const body = encodeURIComponent(
      `Hola, me interesa cotizar el siguiente producto:\n\n` +
      `Producto: ${this.product.name}\n` +
      `Marca: ${this.product.brand}\n\n` +
      `Datos del cliente:\n` +
      `Nombre: ${this.formNombre}\n` +
      `Correo: ${this.formEmail}\n` +
      `Teléfono: ${this.formTelefono}\n` +
      `${this.formMensaje ? 'Mensaje: ' + this.formMensaje : ''}\n\n` +
      `Quedo atento a su respuesta.`
    );

    window.location.href = `mailto:ventas@smart-lub.cl?subject=${subject}&body=${body}`;
    this.cotizacionEnviada = true;
  }
}
