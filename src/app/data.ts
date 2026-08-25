import { DomSanitizer } from '@angular/platform-browser';

export const getProducts = (sanitizer: DomSanitizer) => [
    {
      id: 'mannol-75w85-api-gl4',
      name: 'MANNOL 75W85 API GL4',
      image: 'assets/images/mannol-75w85-api-gl4.png',
      specs: [
        {
                title: 'Especificaciones',
                content: 'API GL-4 / MT-1, MIL-L 2105'
        },
        {
                title: 'Aplicación',
                content: 'Cajas manuales sincronizadas y no sincronizadas pesadas.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'GL4',
      description: 'Aceite semisintético de última generación para transmisiones manuales. Ahorro de combustible, cambios suaves y protección anticorrosión. Ideal para cajas sincronizadas y no sincronizadas pesadas. API GL-4 / MT-1.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-energy-premium-5w-30',
      name: 'MANNOL Energy Premium 5W-30',
      image: 'assets/images/mannol-energy-premium-5w-30.jpg',
      specs: [
        {
                title: 'Especificaciones',
                content: 'ACEA C2/C3, API SP/SN, VW 505 01'
        },
        {
                title: 'Aplicación',
                content: 'Motores diésel modernos con DPF y gasolina de inyección directa.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W30',
      description: 'Aceite sintético Mid SAPS para motores diésel modernos con filtro DPF y gasolina de inyección directa. Ahorro de combustible y máxima protección. ACEA C2/C3, API SP/SN.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-ts-4-shpd-15w-40',
      name: 'MANNOL TS-4 SHPD 15W-40',
      image: 'assets/images/mannol-ts-4-shpd-15w-40.png',
      specs: [
        {
                title: 'Especificaciones',
                content: 'API CI-4 Plus / ACEA E7'
        },
        {
                title: 'Aplicación',
                content: 'Motores de servicio pesado, compatible con alto azufre.'
        }
],
      brand: 'MANNOL',
      category: 'INDUSTRIAL',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '15W40',
      description: 'Aceite mineral-sintético Mid SAPS para servicio pesado. Compatible con sistemas de escape avanzados y resistente a combustibles con alto azufre. API CI-4 Plus / ACEA E7.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-legend-extra-0w-30',
      name: 'MANNOL LEGEND EXTRA 0W-30',
      image: 'assets/images/mannol-legend-extra-0w-30.jpg',
      specs: [
        {
                title: 'Especificaciones',
                content: 'API SP, API SN Plus, ILSAC GF-7A, ACEA C2/C3'
        },
        {
                title: 'Composición',
                content: 'Bi-sintético Premium (PAO+ésteres).'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '0W30',
      description: 'Aceite de motor totalmente sintético bi-sintético Premium (PAO+ésteres). Máxima protección y eficiencia para motores modernos. API SP, API SN Plus, ILSAC GF-7A, ACEA C2/C3.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-10w-60-racing-full-synthetic',
      name: 'MANNOL 10W-60 RACING FULL SYNTHETIC',
      image: 'assets/images/mannol-10w-60-racing-full-synthetic.webp',
      specs: [
        {
                title: 'Especificaciones',
                content: 'SAE 10W-60, API SN, ACEA A3/B4'
        },
        {
                title: 'Uso Ideal',
                content: 'Condiciones extremas, competición y conducción deportiva.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '10W60',
      description: 'Aceite de motor bi-sintético de altísimo rendimiento para condiciones extremas, competición o conducción deportiva. SAE 10W-60, API SN, ACEA A3/B4.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-energy-formula-pd-5w-40',
      name: 'MANNOL ENERGY FORMULA PD 5W-40',
      image: 'assets/images/mannol-energy-formula-pd-5w-40.png',
      specs: [
        {
                title: 'Especificaciones',
                content: 'SAE 5W-40, API SN, ACEA C3'
        },
        {
                title: 'Tecnología',
                content: 'Tecnología de ésteres. Ahorra combustible y facilita el arranque.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W40',
      description: 'Aceite 100% sintético de altísimo rendimiento con tecnología de ésteres. Ahorra combustible y facilita el arranque en frío. SAE 5W-40, API SN, ACEA C3.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-extra-gear-oil-75w-90',
      name: 'MANNOL EXTRA GEAR OIL 75W-90',
      image: 'assets/images/mannol-extra-gear-oil-75w-90.webp',
      specs: [
        {
                title: 'Especificaciones',
                content: 'API GL-4 y GL-5 LS'
        },
        {
                title: 'Beneficios',
                content: 'Suavidad de cambio y ahorro de energía.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '75W90',
      description: 'Aceite sintético para transmisiones de última generación. Combina API GL-4 y GL-5 LS. Suavidad de cambio y ahorro de energía.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-atf-cvt',
      name: 'MANNOL ATF CVT',
      image: 'assets/images/mannol-atf-cvt.jpg',
      specs: [
        {
                title: 'Aplicación',
                content: 'Transmisiones de velocidad variable (CVT) con cadena articulada rígida o cadena de tracción de acero.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'CVT',
      description: 'Aceite sintético especial para transmisiones de velocidad variable (CVT) con cadena articulada rígida o cadena de tracción de acero.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-75w-mtf-3-gl-4',
      name: 'MANNOL 75W MTF-3 GL-4',
      image: 'assets/images/mannol-75w-mtf-3-gl-4.png',
      specs: [
        {
                title: 'Normas y Especificaciones Clave',
                content: 'SAE 75W, API GL-4, JWS 2271'
        },
        {
                title: 'Tipo de Vehículo y Componentes',
                content: 'Vehículos de pasajeros y todoterrenos. Cajas de cambio manuales y robotizadas.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '75W',
      description: 'Aceite universal totalmente sintético para transmisiones manuales y robotizadas de última generación. SAE 75W, API GL-4.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'mannol-mtf-4-gear-oil-75w-80',
      name: 'MANNOL MTF-4 GEAR OIL 75W-80',
      image: 'assets/images/mannol-mtf-4-gear-oil-75w-80.png',
      specs: [
        {
                title: 'Normas y Especificaciones Clave',
                content: 'SAE 75W-80, API GL-4, Totalmente sintético'
        },
        {
                title: 'Recomendaciones',
                content: 'Cajas de cambios manuales sincronizadas de 5 y 6 velocidades.'
        }
],
      brand: 'MANNOL',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '75W80',
      description: 'Aceite sintético para maximizar eficiencia y suavidad en cajas de cambios manuales sincronizadas de 5 y 6 velocidades. API GL-4.',
      gradient: 'linear-gradient(135deg, #001B40 0%, #003380 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#002D72"/><rect x="15" y="45" width="50" height="15" fill="#F4C700"/></svg>`)
    },
    {
      id: 'chevron-havoline-sae-0w-20',
      name: 'CHEVRON HAVOLINE SAE 0W-20',
      image: 'assets/images/chevron-havoline-sae-0w-20.png',
      specs: [
        {
                title: 'Normas Clave',
                content: 'SAE 0W-20, API SP / Resource Conserving, ILSAC GF-6A / GF-7A'
        },
        {
                title: 'Aplicaciones Previstas',
                content: 'Diseñado para motores de gasolina modernos, inyección directa y turbocompresor. Certificación GM dexos1 Gen 3.'
        }
],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '0W20',
      description: 'Aceite 100% sintético con tecnología Deposit Shield. Limpieza suprema, protección sin igual contra lodos y barnices. API SP, ILSAC GF-6A.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-havoline-pro-ds-5w-20',
      name: 'CHEVRON HAVOLINE PRO-DS 5W-20',
      image: 'assets/images/chevron-havoline-pro-ds-5w-20.avif',
      specs: [
        {
                title: 'Normas Clave',
                content: 'SAE 5W-20, API SP/RC, ILSAC GF-7/GF-6, GM dexos1 Gen 3'
        },
        {
                title: 'Aplicaciones',
                content: 'Gasolina de alta eficiencia (Turbo GDI), Ford EcoBoost.'
        }
],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W20',
      description: 'Aceite de motor 100% sintético de alta gama. Tecnología Deposit Shield y potenciador de limpieza. SAE 5W-20, API SP/RC.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-havoline-prods-m-5w-30',
      name: 'CHEVRON HAVOLINE ProDS M 5W-30',
      image: 'assets/images/chevron-havoline-prods-m-5w-30.webp',
      specs: [
        {
                title: 'Normas Clave',
                content: 'SAE 5W-30, API SN, API CF, ACEA C2, ACEA C3'
        },
        {
                title: 'Tecnología',
                content: 'Tecnología Mid SAPS. Certificación GM dexos2.'
        }
],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W30',
      description: 'Aceite 100% sintético Mid SAPS con certificación GM dexos2. Protege sistemas de postratamiento DPF y TWC. SAE 5W-30, API SN.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-havoline-atf-multi-vehicle',
      name: 'CHEVRON HAVOLINE ATF MULTI-VEHICLE',
      image: 'assets/images/chevron-havoline-atf-multi-vehicle.jpeg',
      specs: [
        {
                title: 'Especificaciones',
                content: '100% Sintético. JASO 1A-LV, DEXRON-VI y MERCON-LV'
        },
        {
                title: 'Propiedades',
                content: 'Cobertura de garantía oficial GM y Ford.'
        }
],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'ATF',
      description: 'Aceite sintético de baja viscosidad de primera calidad. Doble licencia oficial para GM DEXRON-VI y Ford MERCON-LV.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-havoline-cvt',
      name: 'CHEVRON HAVOLINE CVT+',
      image: 'assets/images/chevron-havoline-cvt.png',
      specs: [],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'CVT+',
      description: 'Aceite 100% sintético formulado específicamente para las modernas transmisiones de variación continua (CVT). Fluidez a bajas temperaturas y protección anti-desgaste.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-havoline-atf4',
      name: 'CHEVRON HAVOLINE ATF+4',
      image: 'assets/images/chevron-havoline-atf4.jpeg',
      specs: [],
      brand: 'CHEVRON',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'ATF+4',
      description: 'Fluido de transmisión automática formulado con bases sintéticas para FCA US LLC (Chrysler, Dodge, Jeep). Cumple Mopar ATF+4.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'lubrax-tecno-10w-40',
      name: 'LUBRAX TECNO 10W-40',
      image: 'assets/images/lubrax-tecno-10w-40.png',
      specs: [
        {
                title: 'Normas Clave',
                content: 'API SN / SL / CF, ACEA A3/B4-08, ACEA A3/B3-12, SAE 10W-40'
        },
        {
                title: 'Alcance',
                content: 'Motores a gasolina de 4 tiempos, diésel liviano, GNC y GLP.'
        }
],
      brand: 'LUBRAX',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '10W40',
      description: 'Aceite semisintético de alto rendimiento. Máxima limpieza interna y protección contra borras. API SN/SL/CF, ACEA A3/B4.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-valora-sae-5w-30',
      name: 'LUBRAX VALORA SAE 5W-30',
      image: 'assets/images/lubrax-valora-sae-5w-30.webp',
      specs: [
        {
                title: 'Normas Clave',
                content: 'API SP, ILSAC GF-6A, SAE 5W-30. Cumple con API SN Plus.'
        },
        {
                title: 'Ahorro de combustible',
                content: 'Hasta un 4.6% gracias a su base con ésteres.'
        }
],
      brand: 'LUBRAX',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W30',
      description: 'Aceite 100% sintético de alta tecnología. Protección superior contra LSPI. Ahorro de combustible hasta 4.6%. API SP, ILSAC GF-6A.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-autolith-2',
      name: 'LUBRAX AUTOLITH 2',
      image: 'assets/images/lubrax-autolith-2.jpg',
      specs: [
        {
                title: 'Normas Clave',
                content: 'Entre -20°C y 130°C. Punto de goteo mínimo 185°C. NLGI 2, DIN 51825 K2K-20'
        },
        {
                title: 'Recomendaciones',
                content: 'Chasis, bombas de agua, rodamientos, juntas universales.'
        }
],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'TALLERES Y LUBRICENTROS',
      short: 'GRASA',
      description: 'Grasa multiuso a base de jabón de litio grado NLGI 2. Excelente estabilidad a la oxidación y protección de rodamientos, chasis y juntas universales.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubritek-sae-5w-30',
      name: 'LUBRITEK SAE 5W-30',
      image: 'assets/images/lubritek-sae-5w-30.webp',
      specs: [
        {
                title: 'Normas Clave',
                content: '100% Sintético, SAE 5W-30. Variantes C3 y Syn. API SN, ACEA C3.'
        },
        {
                title: 'Tipo de Combustible',
                content: 'GASOLINA, DIÉSEL CON DPF.'
        }
],
      brand: 'LUBRITEK',
      category: 'AUTOMOTRIZ',
      segment: 'TALLERES Y LUBRICENTROS',
      short: '5W30',
      description: 'Aceite 100% sintético DPF. Tecnología Low SAPS para vehículos con filtros de partículas. API SN, ACEA C3.',
      gradient: 'linear-gradient(135deg, #111 0%, #333 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="15" width="60" height="90" rx="4" fill="#222"/><rect x="10" y="40" width="60" height="20" fill="#F4C700"/><text x="15" y="55" fill="#000" font-size="10" font-weight="900" font-family="Outfit">LUBRITEK</text></svg>`)
    },
    {
      id: 'cepsa-auriga-te-55-10w30',
      name: 'CEPSA AURIGA TE 55 10W30',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones de tractores (UTTO): frenos húmedos, sistemas hidráulicos, embragues y convertidores de par.' },
        { title: 'Especificaciones', content: 'API GL-4; Allison C3/C4; CAT TO-2; ZF TE-ML; MF CMS 1145/1143/1141/1135; John Deere JDM J20C/D; CNH MAT 3525; KUBOTA UDT; VOLVO CE WB-101' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '10W30',
      description: 'Aceite para transmisiones de tractores (UTTO) de última tecnología, para utilización en frenos húmedos, sistemas hidráulicos, embragues y convertidores de par.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-traction-max-15w40',
      name: 'CEPSA TRACTION MAX 15W40',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Especificaciones', content: 'API CI-4, ACEA E7, MAN 3275-1, VOLVO VDS-3, RENAULT RLD2' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Aceite de motor mineral 15W40. API CI-4, ACEA E7, MAN 3275-1, VOLVO VDS-3, RENAULT RLD2.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-agro-plus-15w40',
      name: 'CEPSA AGRO PLUS 15W40',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Maquinaria agrícola: motor, transmisiones, sistema hidráulico, embragues, frenos húmedos (concepto STOU).' },
        { title: 'Especificaciones', content: 'API CG-4/SG, MB 228.1, M. Ferguson M-1139 y M-1144, J. Deere JDM J20C y más.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Aceite de alto rendimiento (concepto STOU) para lubricación de maquinaria agrícola: motor, transmisiones, sistema hidráulico, embragues y frenos húmedos.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-arga-complex-litio',
      name: 'CEPSA ARGA COMPLEX LITIO',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Rodamientos sometidos a altas temperaturas en industrias de plástico, pintura, caucho, papeleras, transporte pesado, minería, cemento y obras públicas.' },
        { title: 'Especificaciones', content: 'T° -20 a 140°C. DIN 51502: KP2N-20; ISO 12924: L-XBDHB2' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: 'GRASA',
      description: 'Grasa de jabón de litio complejo para todo tipo de rodamientos sometidos a altas temperaturas. Utilizada en industrias de plástico, pintura, caucho, papeleras, transporte pesado, minería, cemento y obras públicas.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-arga-litio-ep2-moly',
      name: 'CEPSA ARGA LITIO EP 2 MOLY',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Mecanismos de deslizamiento, vibraciones o cargas elevadas: rótulas, juntas de transmisiones, rodamientos de ruedas, engranajes.' },
        { title: 'Especificaciones', content: 'T° -25 a 130°C. DIN 51502: KPF2K-20; ISO 12924: L-XBCHB2' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: 'GRASA',
      description: 'Grasa múltiple de jabón de litio con bisulfuro de molibdeno, para lubricación de mecanismos sometidos a deslizamiento, vibraciones o cargas elevadas.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-transmisiones-to4-sae30',
      name: 'CEPSA TRANSMISIONES TO-4 SAE 30',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, convertidores de par, cajas de transferencia y mandos finales.' },
        { title: 'Especificaciones', content: 'Caterpillar TO-4, Allison C4, Komatsu Micro Clutch, ZF TE-ML 03C y 07F' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: 'SAE30',
      description: 'Aceite para transmisiones, convertidores de par, cajas de transferencia y mandos finales. Caterpillar TO-4, Allison C4, Komatsu Micro Clutch.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-transmisiones-to4-sae10',
      name: 'CEPSA TRANSMISIONES TO-4 SAE 10',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, convertidores de par, cajas de transferencia y mandos finales.' },
        { title: 'Especificaciones', content: 'Caterpillar TO-4, Allison C4, Komatsu Micro Clutch, ZF TE-ML 03C' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: 'SAE10',
      description: 'Aceite para transmisiones, convertidores de par, cajas de transferencia y mandos finales. Caterpillar TO-4, Allison C4, Komatsu Micro Clutch.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'chevron-delo-400-sde-15w40',
      name: 'CHEVRON DELO 400 SDE 15W40',
      image: 'assets/images/chevron.png',
      specs: [
        { title: 'Especificaciones', content: 'API CK-4, CJ-4, CI-4 Plus, CI-4, CH-4, SN, ACEA E9' },
        { title: 'Aprobaciones OEM', content: 'Cummins CES 20086, Daimler MB 228.31, Mack EOS 4.5, Renault RLD-4, Volvo VDS-4.5, MTU Cat. 2.1, Deutz DQC III-10 LA' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CHEVRON',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Delo 400 SDE SAE 15W-40 con tecnología avanzada ISOSYN. Aceite de motor de alta resistencia API CK-4 para motores diésel GHG 17 con SCR, DPF y EGR. Compatible con modelos anteriores.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-delo-400-xle-sb-15w40',
      name: 'CHEVRON DELO 400 XLE SB NAC 15W40',
      image: 'assets/images/chevron.png',
      specs: [
        { title: 'Especificaciones', content: 'API CK-4, SN. SAE 15W-40. Mezcla sintética de drenaje prolongado.' },
        { title: 'Aplicación', content: 'Motores diésel de cuatro tiempos atmosféricos y turboalimentados, y motores de gasolina de cuatro tiempos.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CHEVRON',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Delo 400 XLE SAE 15W-40 con tecnología ISOSYN. Aceite para flota mixta y drenaje prolongado de mezcla sintética para motores diésel y gasolina de cuatro tiempos.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'chevron-delo-gold-ultra-x-15w40',
      name: 'CHEVRON DELO GOLD ULTRA X 15W40',
      image: 'assets/images/chevron.png',
      specs: [
        { title: 'Especificaciones', content: 'API CI-4 Plus, CI-4, SL. SAE 15W-40. Formulado con tecnología ISOSYN.' },
        { title: 'Aplicación', content: 'Amplia gama de motores diésel de gran potencia y motores gasolina para flotas mixtas.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CHEVRON',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Delo Gold Ultra SAE 15W-40 para flotas mixtas. Diseñado para motores diésel de gran potencia y gasolina. API CI-4 Plus, CI-4, SL. Tecnología ISOSYN.',
      gradient: 'linear-gradient(135deg, #005C94 0%, #002C4A 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#eee"/><path d="M20 50L40 55L60 50V55L40 60L20 55V50Z" fill="#005C94"/><path d="M20 55L40 60L60 55V60L40 65L20 60V55Z" fill="#ED1C24"/></svg>`)
    },
    {
      id: 'lubrax-unitractor-10w30',
      name: 'LUBRAX UNITRACTOR 10W30',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, sistemas hidráulicos y frenos húmedos de maquinaria agrícola y vial (UTTO). Colorante azul.' },
        { title: 'Especificaciones', content: 'API GL-4, SAE 10W-30/80W. Massey Ferguson M-1135/M-1141/M-1143; John Deere JDM J20C/J21A; CNH MAT 3525; Caterpillar TO-2; Allison C-4' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '10W30',
      description: 'Aceite multifuncional premium (UTTO) para transmisiones, sistemas hidráulicos y frenos húmedos de maquinaria agrícola y vial. API GL-4, SAE 10W-30/80W.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-unitractor-premium-10w30',
      name: 'LUBRAX UNITRACTOR PREMIUM 10W30',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Maquinaria agrícola y vial: transmisiones, sistemas hidráulicos y frenos húmedos (UTTO Premium). Base Grupo II, colorante azul.' },
        { title: 'Especificaciones', content: 'AGCO Fluid 821 XL; CNH MAT 3525/3505; Case MS-1207/MS-1209; Allison C-4; Caterpillar TO-2; Volvo WB 101; Renk Doromat' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '10W30',
      description: 'Aceite multifuncional (UTTO) Premium de base Grupo II para maquinaria agrícola y vial. Alta protección contra desgaste en transmisiones, sistemas hidráulicos y frenos húmedos.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-gl5-80w90',
      name: 'LUBRAX GL-5 80W90',
      image: 'assets/images/tambor-balde-lubrax-amarillo.png',
      specs: [
        { title: 'Aplicación', content: 'Diferenciales hipoidales y cajas de transferencia de vehículos de carga, utilitarios y maquinaria.' },
        { title: 'Especificaciones', content: 'API GL-5, MIL-L-2105D, MAN 342 Type M-1. Disponible en variante LS.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '80W90',
      description: 'Lubricante mineral de alto rendimiento para engranajes. Diseñado para diferenciales hipoidales y cajas de transferencia. API GL-5, excelente resistencia a la corrosión.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-top-turbo-15w40',
      name: 'LUBRAX TOP TURBO 15W40',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Motores diésel turboalimentados de servicio pesado y flotas mixtas.' },
        { title: 'Especificaciones', content: 'API CI-4/SL, CG-4, CF-4. Intervalos de cambio extendidos.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Aceite mineral de alto rendimiento para motores diésel turboalimentados de servicio pesado. API CI-4/SL, alta protección contra corrosión y desgaste, excelente control de hollín.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-top-turbo-pro-15w40',
      name: 'LUBRAX TOP TURBO PRO 15W40',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Especificaciones', content: 'API CK-4, CJ-4/SN, ACEA E9-16/E7-16, Mack EOS-4.5, Renault RLD-4, Volvo VDS-4.5, MB 228.31, Cummins CES 20086' },
        { title: 'Tecnología', content: 'Aceites básicos Grupo II. Intervalos de cambio extendidos. Deutz DQC III-10LA, MTU Type 2.1, MAN M 3275.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Aceite multigrado para motores diésel de última generación con aceites básicos Grupo II. Diseñado para motores turboalimentados con intervalos de cambio extendidos.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-unitractor-15w40',
      name: 'LUBRAX UNITRACTOR 15W40',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Tractores y maquinaria agrícola: transmisiones, diferenciales, sistemas hidráulicos y frenos húmedos (UTTO).' },
        { title: 'Especificaciones', content: 'API GL-4; AGCO Fluid 821 XL; Allison C-4; CAT TO-2/MTO; John Deere JDM J20C; MF CMS M1135/M1141/M1143/M1145; NH MAT 3525/3505; Volvo WB 101' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'AGRÍCOLA',
      short: '15W40',
      description: 'Lubricante mineral multifuncional UTTO de alto desempeño para tractores y maquinaria agrícola. Protección superior contra desgaste, herrumbre y control de ruido.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'cepsa-traction-advanced-ls-15w40',
      name: 'CEPSA TRACTION ADVANCED LS 15W40',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite de motor semi sintético 15W40. Apto para vehículos con filtro de partículas (DPF).' },
        { title: 'Especificaciones', content: 'API CK-4, ACEA E11/E9/E7, MAN M 3775/3575, VOLVO VDS 4.5, RENAULT RLD-3' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '15W40',
      description: 'Aceite de motor semi sintético 15W40. Apto para vehículos con filtro de partículas (DPF). API CK-4, ACEA E11/E9/E7, MAN M 3775/3575, VOLVO VDS 4.5, RENAULT RLD-3.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-traction-pro-ls-10w40',
      name: 'CEPSA TRACTION PRO LS 10W40',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite de motor sintético 10W40. Apto para vehículos con filtro de partículas (DPF).' },
        { title: 'Especificaciones', content: 'API CK-4, ACEA E8/E11/E6/E9/E4/E7; MAN 3775/3477/3271, MB 235.28, SCANIA LowAsh, VOLVO VDS-4.5, DAF Extended Drain' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '10W40',
      description: 'Aceite de motor sintético 10W40. Apto para vehículos con filtro de partículas (DPF). API CK-4, ACEA E8/E11/E6/E9/E4/E7; MAN 3775/3477/3271, MB 235.28, SCANIA LowAsh.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-traction-advanced-ls-10w30',
      name: 'CEPSA TRACTION ADVANCED LS 10W30',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite de motor semi sintético 10W30. Apto para vehículos con filtro de partículas (DPF).' },
        { title: 'Especificaciones', content: 'API CK-4, ACEA E9/E7; MAN 3775/3575, MB 228.31, VOLVO VDS-4.5, CAT ECF-3' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '10W30',
      description: 'Aceite de motor semi sintético 10W30. Apto para vehículos con filtro de partículas (DPF). API CK-4, ACEA E9/E7; MAN 3775/3575, MB 228.31, VOLVO VDS-4.5.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-traction-advanced-le-10w40',
      name: 'CEPSA TRACTION ADVANCED LE 10W40',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite de motor semi sintético 10W40. Apto para vehículos con filtro de partículas (DPF).' },
        { title: 'Especificaciones', content: 'API CK-4, ACEA E8/E11/E6/E9/E7, VOLVO VDS 4.5, MAN M 3477/3775/3271, SCANIA LowAsh' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '10W40',
      description: 'Aceite de motor semi sintético 10W40. Apto para vehículos con filtro de partículas (DPF). API CK-4, ACEA E8/E11/E6/E9/E7, VOLVO VDS 4.5, MAN M 3477/3775/3271.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-transm-ep-fe-ld-75w90',
      name: 'CEPSA TRANSM. EP FE+LD 75W90',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Aceite sintético de extrema presión para puentes traseros y cajas manuales.' },
        { title: 'Especificaciones', content: 'API GL-5/GL-4/MT-1, MB-235.8, MAN 342 Type M3, MAN 341 Type Z2/E3, SCANIA STO 1:0' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '75W90',
      description: 'Aceite sintético de extrema presión para puentes traseros y cajas manuales. API GL-5/GL-4/MT-1, MB-235.8, MAN 342 Type M3.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-transmision-fe-ld-75w80',
      name: 'CEPSA TRANSMISIÓN FE+LD 75W80',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Cajas de cambio manuales sincronizadas y no sincronizadas. Alta estabilidad térmica, excelente comportamiento a alta velocidad.' },
        { title: 'Especificaciones', content: 'API GL-4, API MT-1. Reducción del desgaste metálico y a la oxidación.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '75W80',
      description: 'Lubricante para cajas de cambio manuales sincronizadas y no sincronizadas. Alta estabilidad térmica, reducción del desgaste metálico y a la oxidación. API GL-4, MT-1.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-arga-complex-litio-2',
      name: 'CEPSA ARGA COMPLEX LITIO 2',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Aplicación', content: 'Rodamientos sometidos a altas temperaturas en industrias de plástico, pintura, caucho, papeleras, transporte pesado, minería, cemento y obras públicas.' },
        { title: 'Especificaciones', content: 'T° -20 a 140°C. DIN 51502: KP2N-20; ISO 12924: L-XBDHB2' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: 'GRASA',
      description: 'Grasa de jabón de litio complejo grado 2 para todo tipo de rodamientos sometidos a altas temperaturas. Industrias de plástico, pintura, caucho, transporte pesado, minería y obras públicas.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'cepsa-super-coolant-50',
      name: 'CEPSA SUPER COOLANT 50%',
      image: 'assets/images/cepsa.png',
      specs: [
        { title: 'Composición', content: 'Base de etilenglicol con inhibidores de corrosión de alta tecnología orgánica de baja toxicidad. Sin aminas, nitritos, fosfatos, silicatos ni boratos.' },
        { title: 'Protección', content: 'Protección efectiva hasta -37°C. Utilizar directo, sin diluir.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'CEPSA',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: 'COOLANT',
      description: 'Anticongelante fabricado a base de etilenglicol con inhibidores de corrosión de alta tecnología orgánica de baja toxicidad. Protección efectiva hasta -37°C. Utilizar directo, sin diluir.',
      gradient: 'linear-gradient(135deg, #cc0000 0%, #660000 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="10" y="20" width="60" height="80" rx="4" fill="#cc0000"/><text x="15" y="65" fill="white" font-size="10" font-weight="900">CEPSA</text></svg>`)
    },
    {
      id: 'lubrax-extra-turbo-15w40',
      name: 'LUBRAX EXTRA TURBO 15W40',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Motores diésel de alta potencia, turboalimentados o de aspiración natural, dentro y fuera de carretera.' },
        { title: 'Especificaciones', content: 'API CG-4/CF-4/CF, API SH, ACEA E2, MAN M271, MB 228.1, MTU Type 1, VOLVO VDS, RENAULT RD' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '15W40',
      description: 'Aceite multigrado para servicio pesado formulado con aceites básicos Grupo II. Para motores diésel de alta potencia en transporte, minería, construcción, industria y agricultura.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-extra-turbo-20w50',
      name: 'LUBRAX EXTRA TURBO 20W50',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Motores diésel de alta potencia, turboalimentados o de aspiración natural, dentro y fuera de carretera.' },
        { title: 'Especificaciones', content: 'API CG-4/CF-4/CF, API SH, ACEA E2, MAN M271, MB 228.1, MTU Type 1, VOLVO VDS, RENAULT RD' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '20W50',
      description: 'Aceite multigrado para servicio pesado formulado con aceites básicos Grupo II. Para motores diésel de alta potencia en transporte, minería, construcción, industria y agricultura.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-extremo-hd-10w40',
      name: 'LUBRAX EXTREMO HD 10W40',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite 100% sintético multigrado de último desarrollo tecnológico para motores diésel.' },
        { title: 'Especificaciones', content: 'ACEA E7-16/E6-16, DEUTZ DQC IV-10 LA/III-10 LA, MACK EO-N, MB 228.51, VOLVO VDS-3, MAN M 3477/M3271, MTU Type 3.1, RENAULT RLD-2' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '10W40',
      description: 'Aceite 100% sintético multigrado de último desarrollo tecnológico para motores diésel. Cumple las normas más exigentes de control de emisiones europeas y japonesas.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-top-turbo-pro-10w30',
      name: 'LUBRAX TOP TURBO PRO 10W30',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Tecnología', content: 'Aceite semisintético premium para motores diésel de servicio pesado (4 tiempos, turboalimentados, EGR/SCR). Básicos Grupo II.' },
        { title: 'Especificaciones', content: 'API CK-4, CJ-4, CI-4 Plus, CI-4. Intervalos de cambio extendidos, máxima limpieza y protección contra desgaste.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: '10W30',
      description: 'Aceite semisintético premium de alto rendimiento para motores diésel de servicio pesado (4 tiempos, turboalimentados, EGR/SCR). API CK-4. Intervalos de cambio extendidos.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-grans-tac4-30',
      name: 'LUBRAX GRANS TAC-4 30',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada.' },
        { title: 'Especificaciones', content: 'Caterpillar TO-4, Allison C-4, Komatsu KES 07.868.1, Vickers M-2950-S' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: 'SAE30',
      description: 'Aceite mineral monogrado SAE 30 de alta calidad para transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada. Caterpillar TO-4, Allison C-4.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-grans-tac4-50',
      name: 'LUBRAX GRANS TAC-4 50',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada.' },
        { title: 'Especificaciones', content: 'Caterpillar TO-4, Allison C-4, Komatsu KES 07.868.1, Vickers M-2950-S' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: 'SAE50',
      description: 'Aceite mineral monogrado SAE 50 de alta calidad para transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada. Caterpillar TO-4, Allison C-4.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-grans-tac4-10',
      name: 'LUBRAX GRANS TAC-4 10',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada.' },
        { title: 'Especificaciones', content: 'Caterpillar TO-4, Allison C-4, Komatsu KES 07.868.1, Vickers M-2950-S' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'FLOTAS',
      short: 'SAE10',
      description: 'Aceite mineral monogrado SAE 10 de alta calidad para transmisiones, convertidores de par y sistemas hidráulicos de maquinaria pesada. Caterpillar TO-4, Allison C-4.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-autolith-ep2',
      name: 'LUBRAX AUTOLITH EP-2',
      image: 'assets/images/tambor-balde-lubrax-amarillo.png',
      specs: [
        { title: 'Aplicación', content: 'Cojinetes, rodamientos y chasis bajo cargas moderadas o altas. Vehículos y maquinaria industrial.' },
        { title: 'Especificaciones', content: 'Grasa multipropósito jabón de litio NLGI 2 con EP. Excelente resistencia al lavado por agua y protección contra oxidación.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'GRASA',
      description: 'Grasa multipropósito a base de jabón de litio de alto rendimiento, grado NLGI 2, para cojinetes, rodamientos y chasis. Excelente resistencia al lavado por agua y protección contra oxidación.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-lithplus-ep2',
      name: 'LUBRAX LITHPLUS EP-2',
      image: 'assets/images/tambor-balde-lubrax-amarillo.png',
      specs: [
        { title: 'Aplicación', content: 'Alta presión (EP) y altas temperaturas en equipos industriales y automotrices. Cojinetes, rodamientos y articulaciones.' },
        { title: 'Especificaciones', content: 'Grasa complejo de litio NLGI 2. Aprobada Mercedes Benz DBL 6804.50. Excelente resistencia al agua y oxidación.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'GRASA',
      description: 'Grasa multifuncional de complejo de litio NLGI 2 para alta presión (EP) y altas temperaturas. Aprobada Mercedes Benz DBL 6804.50. Ideal para cojinetes, rodamientos y articulaciones.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-lith-ep2',
      name: 'LUBRAX LITH EP-2',
      image: 'assets/images/tambor-balde-lubrax-amarillo.png',
      specs: [
        { title: 'Aplicación', content: 'Condiciones severas: rodamientos, chasis y equipos industriales.' },
        { title: 'Especificaciones', content: 'Grasa jabón de litio con aditivos EP. Excelente resistencia al lavado por agua, protección anticorrosiva y estabilidad mecánica.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'GRASA',
      description: 'Grasa lubricante multipropósito de alto rendimiento con jabón de litio y aditivos de extrema presión (EP). Excelente resistencia al lavado por agua, protección anticorrosiva y estabilidad mecánica.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-hd2-33',
      name: 'LUBRAX HD-2 33',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Composición', content: 'Fluido refrigerante y anticongelante de vida prolongada con base en etilenglicol e inhibidores orgánicos. Sin nitritos, aminas, fosfatos, boratos ni silicatos.' },
        { title: 'Aprobaciones', content: 'GM 6277M, Ford WSS-M97B, Chrysler MS9769, MB 325.0/325.2, VW TL774F, CAT EC-1, Cummins CES 14603, Detroit Diesel 7SE298/93K217, John Deere 8650-5' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'COOLANT',
      description: 'Líquido refrigerante y anticongelante de vida prolongada con base en etilenglicol e inhibidores de corrosión orgánicos. Disponible en versión concentrada y lista para uso.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-hd6',
      name: 'LUBRAX HD-6',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Tecnología', content: 'Refrigerante/anticongelante de larga vida (Heavy Duty) con tecnología OAT. Libre de silicatos, fosfatos y aminas. Contiene nitritos y molibdatos.' },
        { title: 'Aprobaciones', content: 'ASTM D3306/D4340/D6210, CAT EC-1, Cummins, Freightliner, Ford, GM, International, John Deere, Komatsu, MAN, Navistar B1' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'COOLANT',
      description: 'Refrigerante/anticongelante de larga vida (Heavy Duty) con tecnología OAT. Máxima protección contra cavitación y corrosión en motores diésel de carga pesada, autobuses y maquinaria.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    },
    {
      id: 'lubrax-utile-fp-100',
      name: 'LUBRAX UTILE FP 100',
      image: 'assets/images/tambor-lubrax-verde.png',
      specs: [
        { title: 'Aplicación', content: 'Herramientas neumáticas (martillos, remachadoras, motores de aire) y guías de máquinas.' },
        { title: 'Propiedades', content: 'Aceite mineral parafínico con aditivos EP. Alta adhesividad, protección anticorrosiva, resistencia a la oxidación. Minimiza formación de espuma.' },
        { title: 'Formatos Disponibles', content: 'Tambor 208 L · Balde 19 L · Bin 1000 L' }
      ],
      brand: 'LUBRAX',
      category: 'INDUSTRIAL',
      segment: 'MINERÍA',
      short: 'FP100',
      description: 'Aceite mineral parafínico de alto rendimiento con aditivos de extrema presión para herramientas neumáticas y guías de máquinas. Alta adhesividad y excelente protección anticorrosiva.',
      gradient: 'linear-gradient(135deg, #008542 0%, #004d26 100%)',
      svg: sanitizer.bypassSecurityTrustHtml(`<svg width="60" height="90" viewBox="0 0 80 120" style="opacity: 0.8;"><rect x="15" y="15" width="50" height="90" rx="6" fill="#eee"/><rect x="15" y="40" width="50" height="20" fill="#008542"/><text x="20" y="55" fill="white" font-size="10" font-weight="900">LUBRAX</text></svg>`)
    }
];

export const getBrands = (sanitizer: DomSanitizer) => [
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><path d="M0 5L60 15L120 5V15L60 25L0 15V5Z" fill="#005C94"/><path d="M0 15L60 25L120 15V25L60 35L0 25V15Z" fill="#ED1C24"/></svg>`) },
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><text x="5" y="27" fill="white" font-family="Outfit" font-weight="900" font-size="24">FUCHS</text></svg>`) },
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><text x="5" y="27" fill="#008542" font-family="Outfit" font-weight="900" font-size="24">LUBRAX</text></svg>`) },
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><text x="5" y="27" fill="#ff0000" font-family="Outfit" font-weight="900" font-size="24">CEPSA</text></svg>`) },
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><text x="5" y="27" fill="#F4C700" font-family="Outfit" font-weight="900" font-size="24">MANNOL</text></svg>`) },
  { svg: sanitizer.bypassSecurityTrustHtml(`<svg width="100" height="35" viewBox="0 0 120 40" fill="none"><text x="5" y="27" fill="#F4C700" font-family="Outfit" font-weight="900" font-size="24">LUBRITEK</text></svg>`) }
];
