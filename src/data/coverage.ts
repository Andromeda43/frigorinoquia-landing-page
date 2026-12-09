// src/data/coverage.ts
// Municipios donde Frigorinoquia tiene clientes activos (datos del antiguo mapa
// de impacto). Alimenta el mapa de cobertura y sus cifras.

export const plantLocation = { lat: 5.017528674373511, lng: -72.73145083447243 };

export interface CoverageCity {
  name: string;
  department: string;
  customers: number;
  lat: number;
  lng: number;
}

export const coverageCities: CoverageCity[] = [
  { name: "Tauramena", department: "Casanare", customers: 5, lat: 5.0153, lng: -72.7522 },
  { name: "Monterrey", department: "Casanare", customers: 1, lat: 4.8789, lng: -72.8951 },
  { name: "Aguazul", department: "Casanare", customers: 3, lat: 5.1708, lng: -72.5575 },
  { name: "Yopal", department: "Casanare", customers: 16, lat: 5.3476, lng: -72.4065 },
  { name: "Villanueva", department: "Casanare", customers: 8, lat: 4.6107, lng: -72.9264 },
  { name: "Chía", department: "Cundinamarca", customers: 1, lat: 4.8619, lng: -74.0587 },
  { name: "Cali", department: "Valle del Cauca", customers: 1, lat: 3.4516, lng: -76.5325 },
  { name: "Malambo", department: "Atlántico", customers: 1, lat: 10.9639, lng: -74.7964 },
  { name: "Arauca", department: "Arauca", customers: 1, lat: 7.0847, lng: -70.7587 },
  { name: "Sabanalarga", department: "Casanare", customers: 1, lat: 4.8511, lng: -73.0428 },
  { name: "Garagoa", department: "Boyacá", customers: 1, lat: 5.0825, lng: -73.3644 },
  { name: "San Luis de Gaceno", department: "Boyacá", customers: 1, lat: 4.8225, lng: -73.1689 },
  { name: "Medellín", department: "Antioquia", customers: 1, lat: 6.2476, lng: -75.5658 },
  { name: "Sogamoso", department: "Boyacá", customers: 2, lat: 5.7143, lng: -72.9333 },
  { name: "Tunja", department: "Boyacá", customers: 4, lat: 5.5353, lng: -73.3678 },
  { name: "Paz de Ariporo", department: "Casanare", customers: 9, lat: 5.8825, lng: -71.8919 },
  { name: "Tame", department: "Arauca", customers: 2, lat: 6.4603, lng: -71.7361 },
  { name: "Saravena", department: "Arauca", customers: 1, lat: 6.9541, lng: -71.8764 },
  { name: "Puerto Rondón", department: "Arauca", customers: 4, lat: 6.2799, lng: -71.0991 },
  { name: "La Salina", department: "Casanare", customers: 1, lat: 6.12811, lng: -72.3343 },
  { name: "Nunchía", department: "Casanare", customers: 3, lat: 5.6374, lng: -72.1948 },
  { name: "Maní", department: "Casanare", customers: 7, lat: 4.8172, lng: -72.2803 },
  { name: "Pore", department: "Casanare", customers: 5, lat: 5.7217, lng: -71.9908 },
  { name: "Hato Corozal", department: "Casanare", customers: 6, lat: 6.1547, lng: -71.7667 },
  { name: "Puerto Gaitán", department: "Meta", customers: 1, lat: 4.3122, lng: -72.0828 },
  { name: "Cabuyaro", department: "Meta", customers: 5, lat: 4.2836, lng: -72.7875 },
  { name: "Puerto López", department: "Meta", customers: 2, lat: 4.0881, lng: -72.956 },
  { name: "Villavicencio", department: "Meta", customers: 5, lat: 4.142, lng: -73.6266 },
  { name: "San Martín", department: "Meta", customers: 1, lat: 3.6981, lng: -73.6894 },
  { name: "Granada", department: "Meta", customers: 3, lat: 3.5444, lng: -73.7086 },
  { name: "Lejanías", department: "Meta", customers: 8, lat: 3.5286, lng: -74.0236 },
  { name: "Vista Hermosa", department: "Meta", customers: 1, lat: 3.1242, lng: -73.7528 },
  { name: "Barranca de Upía", department: "Meta", customers: 1, lat: 4.5641, lng: -72.961 },
  { name: "San Luis de Palenque", department: "Casanare", customers: 1, lat: 5.3894, lng: -71.9006 },
  { name: "Arauquita", department: "Arauca", customers: 1, lat: 7.0278, lng: -71.4281 },
  { name: "Fortul", department: "Arauca", customers: 1, lat: 6.7959, lng: -71.7705 },
  { name: "Santa Rosalía", department: "Vichada", customers: 1, lat: 5.1414, lng: -70.858 },
  { name: "Aquitania", department: "Boyacá", customers: 1, lat: 5.5194, lng: -72.8869 },
  { name: "Tota", department: "Boyacá", customers: 2, lat: 5.5528, lng: -72.9853 },
  { name: "Ibagué", department: "Tolima", customers: 4, lat: 4.4389, lng: -75.2322 },
  { name: "Cajamarca", department: "Tolima", customers: 6, lat: 4.4378, lng: -75.4267 },
  { name: "Armenia", department: "Quindío", customers: 3, lat: 4.5339, lng: -75.6811 },
  { name: "El Espinal", department: "Tolima", customers: 1, lat: 4.1499, lng: -74.8847 },
  { name: "Bucaramanga", department: "Santander", customers: 1, lat: 7.1193, lng: -73.1227 },
];

export const coverageStats = {
  cities: coverageCities.length,
  departments: new Set(coverageCities.map((c) => c.department)).size,
  customers: coverageCities.reduce((sum, c) => sum + c.customers, 0),
};
