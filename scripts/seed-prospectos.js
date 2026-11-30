// scripts/seed-prospectos.js
// Ejecutar con: node scripts/seed-prospectos.js
// Este script carga los 60 prospectos iniciales en Vercel KV

import { kv } from '@vercel/kv'

const prospectosIniciales = [
  { id: "21", nombre: "Barbería Prestigio", rubro: "Barbería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Pacheco 2294", googleMaps: "https://www.google.com/maps/search/Barber%C3%ADa%20Prestigio", potencialWeb: "Tal vez necesite una" },
  { id: "12", nombre: "Mood Barber", rubro: "Barbería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Blanco Encalada 5067", googleMaps: "https://www.google.com/maps/search/Mood%20Barber", potencialWeb: "Tal vez necesite una" },
  { id: "36", nombre: "Passione", rubro: "Cafetería", zona: "GBA Oeste", localidad: "Ramos Mejía", direccion: "", googleMaps: "https://www.google.com/maps/search/Passione", potencialWeb: "Seguro necesita web" },
  { id: "7", nombre: "FM Studio", rubro: "Estudio fotográfico", zona: "GBA Sur", localidad: "Lomas de Zamora", direccion: "Leandro N. Alem 62", googleMaps: "https://www.google.com/maps/search/FM%20Studio", potencialWeb: "Tal vez necesite una" },
  { id: "19", nombre: "Acesteticaquilmes", rubro: "Estética", zona: "GBA Sur", localidad: "Quilmes", direccion: "Alsina 231", googleMaps: "https://www.google.com/maps/search/Acesteticaquilmes", potencialWeb: "Seguro necesita web" },
  { id: "27", nombre: "Esthetic Center Spa", rubro: "Estética / peluquería", zona: "GBA Sur", localidad: "Quilmes", direccion: "Garibaldi 125", googleMaps: "https://www.google.com/maps/search/Esthetic%20Center%20Spa", potencialWeb: "Seguro necesita web" },
  { id: "28", nombre: "Ferretería Don Camilo", rubro: "Ferretería", zona: "GBA Oeste", localidad: "Ramos Mejía", direccion: "Alvear 16", googleMaps: "https://www.google.com/maps/search/Ferreter%C3%ADa%20Don%20Camilo", potencialWeb: "Probable que no" },
  { id: "8", nombre: "FOTO @ EXPRESS", rubro: "Fotografía / impresión", zona: "GBA Sur", localidad: "Lomas de Zamora", direccion: "Fonrouge 118", googleMaps: "https://www.google.com/maps/search/FOTO%20%40%20EXPRESS", potencialWeb: "Seguro necesita web" },
  { id: "5", nombre: "El Galpón Gym", rubro: "Gimnasio", zona: "GBA Oeste", localidad: "Ituzaingó", direccion: "Juncal 157", googleMaps: "https://www.google.com/maps/search/El%20Galp%C3%B3n%20Gym", potencialWeb: "Seguro necesita web" },
  { id: "11", nombre: "La Mecca Fitness", rubro: "Gimnasio", zona: "GBA Oeste", localidad: "Ituzaingó", direccion: "Eduardo Muñiz 1024", googleMaps: "https://www.google.com/maps/search/La%20Mecca%20Fitness", potencialWeb: "Seguro necesita web" },
  { id: "29", nombre: "FG Todo por Construir", rubro: "Herramientas / construcción", zona: "GBA Oeste", localidad: "Ramos Mejía", direccion: "Álvarez Jonte 89", googleMaps: "https://www.google.com/maps/search/FG%20Todo%20por%20Construir", potencialWeb: "Tal vez necesite una" },
  { id: "25", nombre: "E'star Lavadero", rubro: "Lavadero de autos", zona: "GBA Oeste", localidad: "San Justo", direccion: "Hipólito Yrigoyen 2711", googleMaps: "https://www.google.com/maps/search/E'star%20Lavadero", potencialWeb: "Tal vez necesite una" },
  { id: "32", nombre: "LMD Lavado Artesanal", rubro: "Lavadero de autos", zona: "GBA Oeste", localidad: "San Justo", direccion: "Dr. Ignacio Arieta 2570", googleMaps: "https://www.google.com/maps/search/LMD%20Lavado%20Artesanal", potencialWeb: "Tal vez necesite una" },
  { id: "38", nombre: "Romar Lava2", rubro: "Lavadero de autos", zona: "GBA Oeste", localidad: "San Justo", direccion: "Mármol 2038", googleMaps: "https://www.google.com/maps/search/Romar%20Lava2", potencialWeb: "Tal vez necesite una" },
  { id: "49", nombre: "Mercado Cooperativo COMPA", rubro: "Mercado / tienda de alimentos", zona: "CABA", localidad: "Flores", direccion: "Av. Avellaneda 2177", googleMaps: "https://www.google.com/maps/search/Mercado%20Cooperativo%20COMPA%20Avellaneda%202177", potencialWeb: "Probable que no" },
  { id: "24", nombre: "Confitería Boutique", rubro: "Panadería", zona: "GBA Oeste", localidad: "Haedo", direccion: "Av. Don Bosco 1702", googleMaps: "https://www.google.com/maps/search/Confiter%C3%ADa%20Boutique", potencialWeb: "Seguro necesita web" },
  { id: "9", nombre: "Hecha en Haedo", rubro: "Panadería", zona: "GBA Oeste", localidad: "Haedo", direccion: "Igualdad 1580", googleMaps: "https://www.google.com/maps/search/Hecha%20en%20Haedo", potencialWeb: "Seguro necesita web" },
  { id: "4", nombre: "Confitería Damonte", rubro: "Panadería / confitería", zona: "GBA Oeste", localidad: "Haedo", direccion: "Av. Rivadavia 15977", googleMaps: "https://www.google.com/maps/search/Confiter%C3%ADa%20Damonte", potencialWeb: "Seguro necesita web" },
  { id: "14", nombre: "Parrilla La Soriana", rubro: "Parrilla", zona: "GBA Sur", localidad: "Banfield", direccion: "Alberto Larroque 1556", googleMaps: "https://www.google.com/maps/search/Parrilla%20La%20Soriana", potencialWeb: "Tal vez necesite una" },
  { id: "23", nombre: "CNPastelería", rubro: "Pastelería", zona: "GBA Oeste", localidad: "Haedo", direccion: "Manuel Láinez 1505", googleMaps: "https://www.google.com/maps/search/CNPasteler%C3%ADa", potencialWeb: "Tal vez necesite una" },
  { id: "20", nombre: "Amber Beauty", rubro: "Peluquería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Av. Triunvirato 4361, loc. 7", googleMaps: "https://www.google.com/maps/search/Amber%20Beauty", potencialWeb: "Seguro necesita web" },
  { id: "15", nombre: "Studio 11", rubro: "Peluquería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Ceretti 2131", googleMaps: "https://www.google.com/maps/search/Studio%2011", potencialWeb: "Seguro necesita web" },
  { id: "10", nombre: "La Esquina de las Mascotas", rubro: "Pet shop", zona: "GBA Oeste", localidad: "Castelar", direccion: "Gdor. Inocencio Arias 3054", googleMaps: "https://www.google.com/maps/search/La%20Esquina%20de%20las%20Mascotas", potencialWeb: "Tal vez necesite una" },
  { id: "22", nombre: "Bellagio", rubro: "Pizzería", zona: "GBA Oeste", localidad: "San Justo", direccion: "", googleMaps: "https://www.google.com/maps/search/Bellagio", potencialWeb: "Seguro necesita web" },
  { id: "26", nombre: "El Ángel del Trigo", rubro: "Pizzería", zona: "GBA Oeste", localidad: "San Justo", direccion: "Hipólito Yrigoyen 2636", googleMaps: "https://www.google.com/maps/search/El%20%C3%81ngel%20del%20Trigo", potencialWeb: "Seguro necesita web" },
  { id: "30", nombre: "La Esquina 1101", rubro: "Pizzería", zona: "GBA Sur", localidad: "Banfield", direccion: "Av. Adolfo Alsina 1101", googleMaps: "https://www.google.com/maps/search/La%20Esquina%201101", potencialWeb: "Seguro necesita web" },
  { id: "44", nombre: "Pizzería Lo de Mateo", rubro: "Pizzería", zona: "GBA Sur", localidad: "Banfield", direccion: "Onofre 2025", googleMaps: "https://www.google.com/maps/search/Pizzeria%20lo%20de%20mateo%20Banfield", potencialWeb: "Seguro necesita web" },
  { id: "33", nombre: "Los Paraísos", rubro: "Restaurante / rotisería", zona: "GBA Sur", localidad: "Banfield", direccion: "Almafuerte 1104", googleMaps: "https://www.google.com/maps/search/Los%20Para%C3%ADsos", potencialWeb: "Seguro necesita web" },
  { id: "6", nombre: "El Rey del Pollo", rubro: "Rotisería", zona: "GBA Sur", localidad: "Banfield", direccion: "Av. Adolfo Alsina 700", googleMaps: "https://www.google.com/maps/search/El%20Rey%20del%20Pollo", potencialWeb: "Seguro necesita web" },
  { id: "43", nombre: "Rotisería C&E", rubro: "Rotisería", zona: "GBA Sur", localidad: "Banfield", direccion: "Las Heras 1697", googleMaps: "https://www.google.com/maps/search/Rotiseria%20C%26E%20Banfield", potencialWeb: "Seguro necesita web" },
  { id: "50", nombre: "La Botica Milagrosa", rubro: "Santería / regalería", zona: "CABA", localidad: "Balvanera", direccion: "Av. Corrientes 2228", googleMaps: "https://www.google.com/maps/search/La%20Botica%20Milagrosa%20Corrientes%202228%20CABA", potencialWeb: "Tal vez necesite una" },
  { id: "35", nombre: "NHS Mecánica Ligera", rubro: "Taller de automóviles", zona: "GBA Oeste", localidad: "Morón", direccion: "Vicente López 2236", googleMaps: "https://www.google.com/maps/search/NHS%20Mec%C3%A1nica%20Ligera", potencialWeb: "Tal vez necesite una" },
  { id: "37", nombre: "Pellegrini Cars", rubro: "Taller de automóviles", zona: "GBA Oeste", localidad: "Morón", direccion: "Carlos Pellegrini 1217", googleMaps: "https://www.google.com/maps/search/Pellegrini%20Cars", potencialWeb: "Tal vez necesite una" },
  { id: "39", nombre: "Taller Mecánico Conde", rubro: "Taller mecánico", zona: "GBA Oeste", localidad: "Morón", direccion: "Curupaytí 859", googleMaps: "https://www.google.com/maps/search/Taller%20Mec%C3%A1nico%20Conde", potencialWeb: "Tal vez necesite una" },
  { id: "40", nombre: "Taller Mecánico El Colo", rubro: "Taller mecánico", zona: "GBA Oeste", localidad: "Morón", direccion: "Antonio Rivero 2577", googleMaps: "https://www.google.com/maps/search/Taller%20Mec%C3%A1nico%20El%20Colo", potencialWeb: "Tal vez necesite una" },
  { id: "41", nombre: "Taller Mecánico Libra", rubro: "Taller mecánico", zona: "GBA Oeste", localidad: "Morón", direccion: "Domingo French 786", googleMaps: "https://www.google.com/maps/search/Taller%20Mec%C3%A1nico%20Libra", potencialWeb: "Tal vez necesite una" },
  { id: "46", nombre: "Fotolomdos", rubro: "Tienda de fotografía", zona: "GBA Sur", localidad: "Lomas de Zamora", direccion: "Laprida 414", googleMaps: "https://www.google.com/maps/search/Fotolomdos%20Lomas%20de%20Zamora", potencialWeb: "Seguro necesita web" },
  { id: "47", nombre: "La Casa del Regalo CABA", rubro: "Tienda de regalos", zona: "CABA", localidad: "Almagro", direccion: "Av. Corrientes 4591", googleMaps: "https://www.google.com/maps/search/La%20Casa%20del%20Regalo%20CABA", potencialWeb: "Probable que no" },
  { id: "48", nombre: "Viernes 13", rubro: "Tienda de regalos / diseño", zona: "CABA", localidad: "Almagro", direccion: "Gascón 1093", googleMaps: "https://www.google.com/maps/search/Viernes%2013%20Gasc%C3%B3n%201093%20CABA", potencialWeb: "Probable que no" },
  { id: "42", nombre: "Veterinaria AMVet", rubro: "Veterinaria", zona: "CABA", localidad: "Villa Urquiza", direccion: "Monroe 4369", googleMaps: "https://www.google.com/maps/search/Veterinaria%20AMVet", potencialWeb: "Seguro necesita web" },
  { id: "1", nombre: "FOR PET Veterinaria", rubro: "Veterinaria / pet shop", zona: "CABA", localidad: "Villa Urquiza", direccion: "Altolaguirre 1803", googleMaps: "https://www.google.com/maps/search/FOR%20PET%20Veterinaria", potencialWeb: "Seguro necesita web" },
  { id: "2", nombre: "PuntoVet Villa Urquiza", rubro: "Veterinaria / pet shop", zona: "CABA", localidad: "Villa Urquiza", direccion: "Av. Olazábal 5601", googleMaps: "https://www.google.com/maps/search/PuntoVet%20Villa%20Urquiza", potencialWeb: "Seguro necesita web" },
  { id: "17", nombre: "Vivero Las Acacias", rubro: "Vivero", zona: "GBA Oeste", localidad: "San Justo", direccion: "Pres. Juan Domingo Perón 883", googleMaps: "https://www.google.com/maps/search/Vivero%20Las%20Acacias", potencialWeb: "Seguro necesita web" },
  { id: "45", nombre: "Vivero TERRANOVA", rubro: "Vivero", zona: "GBA Oeste", localidad: "San Justo", direccion: "Ambrosetti 2349", googleMaps: "https://www.google.com/maps/search/Vivero%20TERRANOVA%20San%20Justo", potencialWeb: "Seguro necesita web" },
  { id: "18", nombre: "Vivero Troilo", rubro: "Vivero", zona: "GBA Oeste", localidad: "San Justo", direccion: "Av. Brig. Gral. Juan Manuel de Rosas 4765", googleMaps: "https://www.google.com/maps/search/Vivero%20Troilo", potencialWeb: "Seguro necesita web" },
  { id: "3", nombre: "Charlotte Zapatos", rubro: "Zapatería", zona: "GBA Sur", localidad: "Quilmes", direccion: "Alsina 162", googleMaps: "https://www.google.com/maps/search/Charlotte%20Zapatos", potencialWeb: "Seguro necesita web" },
  { id: "31", nombre: "Lady Stork Quilmes", rubro: "Zapatería", zona: "GBA Sur", localidad: "Quilmes", direccion: "Av. Rivadavia 101", googleMaps: "https://www.google.com/maps/search/Lady%20Stork%20Quilmes", potencialWeb: "Tal vez necesite una" },
  { id: "34", nombre: "MAE Marcela Emi", rubro: "Zapatería", zona: "GBA Sur", localidad: "Quilmes", direccion: "Lavalle 557", googleMaps: "https://www.google.com/maps/search/MAE%20Marcela%20Emi", potencialWeb: "Tal vez necesite una" },
  { id: "13", nombre: "OZETA", rubro: "Zapatería", zona: "GBA Sur", localidad: "Quilmes", direccion: "Alsina 150", googleMaps: "https://www.google.com/maps/search/OZETA", potencialWeb: "Seguro necesita web" },
  { id: "51", nombre: "Kutz Barbershop", rubro: "Barbería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Altolaguirre 2197", googleMaps: "https://www.google.com/maps/search/Kutz+Barbershop", potencialWeb: "Seguro necesita web" },
  { id: "52", nombre: "Willy's Barber", rubro: "Barbería", zona: "CABA", localidad: "Villa Urquiza", direccion: "Av. Victor Hugo (entre Urquiza y...)", googleMaps: "https://www.google.com/maps/search/Willy's+Barber+Villa+Urquiza", potencialWeb: "Tal vez necesite una" },
  { id: "55", nombre: "Yellow Peluquería", rubro: "Peluquería", zona: "CABA", localidad: "Caballito", direccion: "Av. San Martín 1358", googleMaps: "https://www.google.com/maps/search/Yellow+Peluqueria+Caballito", potencialWeb: "Seguro necesita web" },
  { id: "56", nombre: "MY Barbershop", rubro: "Barbería / Peluquería", zona: "CABA", localidad: "Palermo", direccion: "Thames 2489", googleMaps: "https://www.google.com/maps/search/MY+Barbershop+Thames+2489", potencialWeb: "Seguro necesita web" },
  { id: "57", nombre: "Fade Barbershop", rubro: "Barbería", zona: "CABA", localidad: "Palermo", direccion: "Costa Rica 4268", googleMaps: "https://www.google.com/maps/search/Fade+Barbershop+Costa+Rica+4268", potencialWeb: "Tal vez necesite una" },
  { id: "58", nombre: "Look & Arte Hair", rubro: "Peluquería", zona: "CABA", localidad: "Belgrano", direccion: "Arcos 2140", googleMaps: "https://www.google.com/maps/search/Look+&+Arte+Hair+Arcos+2140", potencialWeb: "Seguro necesita web" },
  { id: "59", nombre: "Lotus Estilistas", rubro: "Peluquería / Barbería", zona: "CABA", localidad: "San Telmo", direccion: "Defensa 1213", googleMaps: "https://www.google.com/maps/search/Lotus+Estilistas+Defensa+1213", potencialWeb: "Tal vez necesite una" },
  { id: "60", nombre: "Estilistas San Telmo", rubro: "Peluquería Unisex", zona: "CABA", localidad: "San Telmo", direccion: "", googleMaps: "https://www.google.com/maps/search/Estilistas+San+Telmo", potencialWeb: "Tal vez necesite una" }
]

async function seed() {
  try {
    console.log('🔄 Conectando a Vercel KV...')
    const existentes = (await kv.get('prospectos')) || []
    const forzar = process.argv.includes('--force')

    if (existentes.length > 0 && !forzar) {
      console.log(`⚠️ Ya hay ${existentes.length} prospectos en Vercel KV. No se sobreescribió nada.`)
      console.log('   Si realmente querés reemplazarlos por los 60 iniciales, ejecutá con --force.')
      return
    }

    console.log(`📊 Cargando ${prospectosIniciales.length} prospectos...`)
    await kv.set('prospectos', prospectosIniciales)

    console.log(`✅ ${prospectosIniciales.length} prospectos cargados exitosamente en Vercel KV`)
    console.log('🎉 ¡Listo! Ya podés verlos en /personal/prospectos')
  } catch (error) {
    console.error('❌ Error al cargar prospectos:', error)
    process.exit(1)
  }
}

seed()