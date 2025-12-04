const { MongoClient } = require('mongodb');
require('dotenv').config();

const gifts = [
    {
        name: "Sofá de Tela Azul",
        category: "Muebles",
        condition: "Bueno",
        age: 2,
        description: "Sofá cómodo de dos plazas",
        image: "sofa.jpg",
        location: "Madrid",
        postedBy: "Juan Pérez",
        postedDate: new Date("2024-01-15")
    },
    {
        name: "Lámpara Vintage",
        category: "Decoración",
        condition: "Excelente",
        age: 5,
        description: "Lámpara de pie estilo vintage",
        image: "lamp.jpg",
        location: "Barcelona",
        postedBy: "María García",
        postedDate: new Date("2024-01-14")
    },
    {
        name: "Libros Infantiles",
        category: "Libros",
        condition: "Nuevo",
        age: 1,
        description: "Colección de 10 libros infantiles",
        image: "books.jpg",
        location: "Valencia",
        postedBy: "Carlos López",
        postedDate: new Date("2024-01-13")
    },
    {
        name: "Bicicleta de Montaña",
        category: "Deportes",
        condition: "Usado",
        age: 3,
        description: "Bicicleta tamaño adulto",
        image: "bike.jpg",
        location: "Sevilla",
        postedBy: "Ana Rodríguez",
        postedDate: new Date("2024-01-12")
    },
    {
        name: "Juego de Vajilla",
        category: "Cocina",
        condition: "Bueno",
        age: 4,
        description: "Juego completo para 6 personas",
        image: "dishes.jpg",
        location: "Bilbao",
        postedBy: "Pedro Sánchez",
        postedDate: new Date("2024-01-11")
    },
    {
        name: "Guitarra Acústica",
        category: "Instrumentos",
        condition: "Excelente",
        age: 2,
        description: "Guitarra marca Yamaha",
        image: "guitar.jpg",
        location: "Málaga",
        postedBy: "Laura Fernández",
        postedDate: new Date("2024-01-10")
    },
    {
        name: "Mesa de Centro",
        category: "Muebles",
        condition: "Bueno",
        age: 3,
        description: "Mesa de madera de roble",
        image: "table.jpg",
        location: "Zaragoza",
        postedBy: "David Martínez",
        postedDate: new Date("2024-01-09")
    },
    {
        name: "Cámara Digital",
        category: "Electrónica",
        condition: "Usado",
        age: 5,
        description: "Cámara Canon PowerShot",
        image: "camera.jpg",
        location: "Murcia",
        postedBy: "Elena Gómez",
        postedDate: new Date("2024-01-08")
    },
    {
        name: "Juguetes Educativos",
        category: "Juguetes",
        condition: "Nuevo",
        age: 1,
        description: "Set de bloques de construcción",
        image: "toys.jpg",
        location: "Palma",
        postedBy: "Miguel Torres",
        postedDate: new Date("2024-01-07")
    },
    {
        name: "Máquina de Coser",
        category: "Hogar",
        condition: "Excelente",
        age: 10,
        description: "Máquina Singer antigua",
        image: "sewing.jpg",
        location: "Las Palmas",
        postedBy: "Sofía Ruiz",
        postedDate: new Date("2024-01-06")
    },
    {
        name: "Patines en Línea",
        category: "Deportes",
        condition: "Bueno",
        age: 2,
        description: "Patines talla 42",
        image: "skates.jpg",
        location: "Granada",
        postedBy: "Javier Díaz",
        postedDate: new Date("2024-01-05")
    },
    {
        name: "Plantas de Interior",
        category: "Jardín",
        condition: "Nuevo",
        age: 1,
        description: "Variedad de plantas de interior",
        image: "plants.jpg",
        location: "Alicante",
        postedBy: "Carmen Vázquez",
        postedDate: new Date("2024-01-04")
    },
    {
        name: "Ordenador Portátil",
        category: "Electrónica",
        condition: "Usado",
        age: 4,
        description: "Lenovo ThinkPad funcionando",
        image: "laptop.jpg",
        location: "Córdoba",
        postedBy: "Alejandro Jiménez",
        postedDate: new Date("2024-01-03")
    },
    {
        name: "Ropa de Bebé",
        category: "Ropa",
        condition: "Bueno",
        age: 2,
        description: "Lote de ropa para bebé 0-6 meses",
        image: "babyclothes.jpg",
        location: "Valladolid",
        postedBy: "Patricia Romero",
        postedDate: new Date("2024-01-02")
    },
    {
        name: "Estantería de Libros",
        category: "Muebles",
        condition: "Excelente",
        age: 5,
        description: "Estantería de madera 5 niveles",
        image: "bookshelf.jpg",
        location: "Vigo",
        postedBy: "Roberto Hernández",
        postedDate: new Date("2024-01-01")
    },
    {
        name: "Herramientas de Jardín",
        category: "Jardín",
        condition: "Usado",
        age: 3,
        description: "Set completo de herramientas",
        image: "tools.jpg",
        location: "Gijón",
        postedBy: "Isabel Castro",
        postedDate: new Date("2023-12-31")
    }
];

async function importData() {
    let client;
    
    try {
        console.log('Starting data import...');
        
        // Conectar a MongoDB
        client = new MongoClient(process.env.MONGODB_URI);
        await client.connect();
        console.log('Connected to MongoDB');
        
        const db = client.db();
        const collection = db.collection('gifts');
        
        // Limpiar colección existente (opcional)
        // await collection.deleteMany({});
        
        // Insertar los 16 documentos
        const result = await collection.insertMany(gifts);
        
        console.log(`✅ Successfully imported ${result.insertedCount} documents`);
        console.log('Document IDs:', Object.values(result.insertedIds));
        
        // Verificar que hay 16 documentos
        const count = await collection.countDocuments();
        console.log(`Total documents in collection: ${count}`);
        
        // Tomar captura de pantalla para la TAREA 2
        console.log('\n📸 Para la TAREA 2, toma captura de:');
        console.log('1. Abre MongoDB Compass');
        console.log('2. Conéctate a tu base de datos');
        console.log('3. Ve a la colección "gifts"');
        console.log('4. Deberías ver 16 documentos');
        console.log('5. Toma captura de pantalla completa');
        
    } catch (error) {
        console.error('Error importing data:', error);
    } finally {
        if (client) {
            await client.close();
            console.log('Connection closed');
        }
    }
}

importData();