const { getDb, dbRun, dbAll } = require('./database');

async function seed() {
  const db = await getDb();

  const rows = dbAll('SELECT COUNT(*) AS total FROM usuarios');

  if (rows[0].total > 0) {
    console.log('La base de datos ya tiene datos. Omitiendo seed.');
    return;
  }

  const usuarios = [
    {
      nombre: 'María García López',
      email: 'maria.garcia@email.com',
      edad: 29,
      telefono: '+34 612 345 678',
      direccion: 'Calle Mayor 15, 3ºB',
      ciudad: 'Madrid',
      pais: 'España',
      fecha_nacimiento: '1997-03-12',
      bio: 'Desarrolladora full-stack apasionada por la tecnología y el café.'
    },
    {
      nombre: 'Carlos Rodríguez Pérez',
      email: 'carlos.rodriguez@email.com',
      edad: 35,
      telefono: '+52 55 1234 5678',
      direccion: 'Av. Reforma 222, Col. Juárez',
      ciudad: 'Ciudad de México',
      pais: 'México',
      fecha_nacimiento: '1991-08-25',
      bio: 'Ingeniero de software especializado en arquitecturas cloud.'
    },
    {
      nombre: 'Ana Martínez Fernández',
      email: 'ana.martinez@email.com',
      edad: 42,
      telefono: '+54 11 5555 1234',
      direccion: 'Av. Corrientes 1234, Piso 5',
      ciudad: 'Buenos Aires',
      pais: 'Argentina',
      fecha_nacimiento: '1984-01-30',
      bio: 'Product manager con experiencia en startups tecnológicas.'
    },
    {
      nombre: 'Luis Hernández Silva',
      email: 'luis.hernandez@email.com',
      edad: 27,
      telefono: '+57 300 123 4567',
      direccion: 'Carrera 7 #45-67, Apt 301',
      ciudad: 'Bogotá',
      pais: 'Colombia',
      fecha_nacimiento: '1999-11-05',
      bio: 'Estudiante de ingeniería informática y desarrollador junior.'
    },
    {
      nombre: 'Sofía Torres Castillo',
      email: 'sofia.torres@email.com',
      edad: 31,
      telefono: '+56 9 8765 4321',
      direccion: 'Av. Providencia 2340, Depto 12',
      ciudad: 'Santiago',
      pais: 'Chile',
      fecha_nacimiento: '1995-06-18',
      bio: 'Diseñadora UX/UI que disfruta crear experiencias digitales inclusivas.'
    }
  ];

  for (const u of usuarios) {
    dbRun(
      `INSERT INTO usuarios (nombre, email, edad, telefono, direccion, ciudad, pais, fecha_nacimiento, bio)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [u.nombre, u.email, u.edad, u.telefono, u.direccion, u.ciudad, u.pais, u.fecha_nacimiento, u.bio]
    );
  }

  console.log(`${usuarios.length} usuarios de ejemplo insertados.`);
}

module.exports = { seed };
