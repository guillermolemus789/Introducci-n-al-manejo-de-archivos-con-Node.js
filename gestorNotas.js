const fs = require('fs');

const archivo = 'notas.json';

const leerNotas = () => {
    if (!fs.existsSync(archivo)) {
        return [];
    }
    const data = fs.readFileSync(archivo, 'utf-8');
    return data ? JSON.parse(data) : [];
};

const guardarNotas = (notas) => {
    fs.writeFileSync(archivo, JSON.stringify(notas, null, 4));
};

const crearNota = (titulo, contenido) => {
    const notas = leerNotas();
    const existe = notas.find(nota => nota.titulo === titulo);
    
    if (!existe) {
        notas.push({ titulo, contenido });
        guardarNotas(notas);
        console.log(`Nota "${titulo}" creada.`);
    } else {
        console.log(`La nota "${titulo}" ya existe.`);
    }
};

const listarNotas = () => {
    const notas = leerNotas();
    
    if (notas.length === 0) {
        console.log("No hay notas guardadas.");
    } else {
        console.log("=== Mis Notas ===");
        notas.forEach(nota => {
            console.log(`Título: ${nota.titulo}`);
            console.log(`Contenido: ${nota.contenido}`);
            console.log("-----------------");
        });
    }
};

const eliminarNota = (titulo) => {
    const notas = leerNotas();
    const notasFiltradas = notas.filter(nota => nota.titulo !== titulo);
    
    if (notas.length !== notasFiltradas.length) {
        guardarNotas(notasFiltradas);
        console.log(`Nota "${titulo}" eliminada correctamente.`);
    } else {
        console.log(`No se encontró ninguna nota con el título "${titulo}".`);
    }
};

crearNota("Proyecto", "Terminar el entregable de Node.js");
crearNota("Compras", "Comprar café y galletas");
listarNotas();
eliminarNota("Compras");
listarNotas();