import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DomSanitizer } from '@angular/platform-browser';
import { getProducts } from '../data';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-productos',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './productos.component.html',
  styleUrls: ['./productos.component.css']
})
export class ProductosComponent implements OnInit {
  activeSegment = 'TODOS';
  activeBrand = 'TODOS';
  activeType = 'TODOS';
  activeViscosity = 'TODOS';
  sidebarOpen = false;

  products: any[] = [];
  segments: string[] = ['TODOS', 'TALLERES Y LUBRICENTROS', 'AGRÍCOLA', 'FLOTAS', 'MINERÍA'];
  brands: string[] = [];
  productTypes: string[] = [];
  viscosities: string[] = [];

  constructor(private sanitizer: DomSanitizer, private router: Router) {}

  ngOnInit() {
    this.products = getProducts(this.sanitizer);
    this.brands = ['TODOS', ...Array.from(new Set(this.products.map(p => p.brand))).sort()];
    this.buildDynamicFilters();
  }

  buildDynamicFilters() {
    // Build product types from the 'short' field intelligently
    const typeMap: Record<string, string> = {};
    for (const p of this.products) {
      const s = (p.short || '').toUpperCase();
      if (s.includes('GRASA') || s === 'GRASA') typeMap['GRASA'] = 'GRASA';
      else if (s.includes('COOLANT') || s === 'COOLANT') typeMap['REFRIGERANTE'] = 'REFRIGERANTE';
      else if (s.includes('ATF') || s === 'CVT' || s === 'CVT+' || s === 'ATF+4') typeMap['TRANSMISIÓN AUTO'] = 'TRANSMISIÓN AUTO';
      else if (s.includes('SAE') || s === 'SAE30' || s === 'SAE50' || s === 'SAE10') typeMap['TRANSMISIÓN INDUSTRIAL'] = 'TRANSMISIÓN INDUSTRIAL';
      else if (s.includes('75W') || s.includes('80W')) typeMap['ENGRANAJES'] = 'ENGRANAJES';
      else if (s === 'FP100') typeMap['NEUMÁTICAS'] = 'NEUMÁTICAS';
      else typeMap['ACEITE MOTOR'] = 'ACEITE MOTOR';
    }
    this.productTypes = ['TODOS', ...Object.keys(typeMap).sort()];

    // Build viscosities
    const viscs = new Set<string>();
    for (const p of this.products) {
      const s = (p.short || '').toUpperCase();
      if (/\d+W[-]?\d+/.test(s) || /^SAE\d+$/.test(s)) {
        viscs.add(s);
      }
    }
    this.viscosities = ['TODOS', ...Array.from(viscs).sort()];
  }

  getProductType(product: any): string {
    const s = (product.short || '').toUpperCase();
    if (s.includes('GRASA') || s === 'GRASA') return 'GRASA';
    if (s.includes('COOLANT') || s === 'COOLANT') return 'REFRIGERANTE';
    if (s.includes('ATF') || s === 'CVT' || s === 'CVT+' || s === 'ATF+4') return 'TRANSMISIÓN AUTO';
    if (s === 'SAE30' || s === 'SAE50' || s === 'SAE10') return 'TRANSMISIÓN INDUSTRIAL';
    if (s.includes('75W') || s.includes('80W')) return 'ENGRANAJES';
    if (s === 'FP100') return 'NEUMÁTICAS';
    return 'ACEITE MOTOR';
  }

  get filteredProducts() {
    return this.products.filter(p => {
      const matchesBrand = this.activeBrand === 'TODOS' || p.brand === this.activeBrand;
      const matchesSegment = this.activeSegment === 'TODOS' || p.segment === this.activeSegment;
      const matchesType = this.activeType === 'TODOS' || this.getProductType(p) === this.activeType;
      const matchesViscosity = this.activeViscosity === 'TODOS' || (p.short || '').toUpperCase() === this.activeViscosity;
      return matchesBrand && matchesSegment && matchesType && matchesViscosity;
    });
  }

  get activeFiltersCount(): number {
    let count = 0;
    if (this.activeBrand !== 'TODOS') count++;
    if (this.activeType !== 'TODOS') count++;
    if (this.activeViscosity !== 'TODOS') count++;
    return count;
  }

  clearAllFilters() {
    this.activeSegment = 'TODOS';
    this.activeBrand = 'TODOS';
    this.activeType = 'TODOS';
    this.activeViscosity = 'TODOS';
  }

  viewDetails(product: any) {
    this.router.navigate(['/productos', product.id]);
  }

  toggleSidebar() {
    this.sidebarOpen = !this.sidebarOpen;
  }
}
