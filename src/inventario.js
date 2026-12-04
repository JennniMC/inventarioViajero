import { Router } from "express";

const InventarioRouter = Router();

let inventario = [
    {
        id: 1,
        nombre: "Poción de vida",
        tipo: "CONSUMIBLE",
        cantidad: 5,
        valor: 50
    },
    {
        id: 2,
        nombre: "Espada de hierro",
        tipo: "ARMA",
        cantidad: 1,
        valor: 250
    },
    {
        id: 3,
        nombre: "Escudo de madera",
        tipo: "ARMADURA",
        cantidad: 1,
        valor: 100
    }
];

let contadorID = 3;
const tiposValidos = ["ARMA", "ARMADURA", "CONSUMIBLE"];


InventarioRouter.get("/", (req, res) => {
    res.status(200).json(inventario);
});


InventarioRouter.post("/", (req, res) => {
    const { nombre, tipo, cantidad, valor } = req.body;

 
    if (!nombre || !tipo || cantidad === undefined || valor === undefined) {
        return res.status(400).json({
            error: "Todos los campos son obligatorios (nombre, tipo, cantidad, valor)."
        });
    }

   
    if (typeof cantidad !== "number" || cantidad <= 0) {
        return res.status(400).json({
            error: "La cantidad debe ser mayor a cero."
        });
    }

    
    if (typeof valor !== "number" || valor < 0) {
        return res.status(400).json({
            error: "El valor no puede ser negativo."
        });
    }

    
    const tipoMayus = tipo.toUpperCase();
    if (!tiposValidos.includes(tipoMayus)) {
        return res.status(400).json({
            error: "El tipo debe ser ARMA, ARMADURA o CONSUMIBLE."
        });
    }

   
    contadorID += 1;

    const nuevoObjeto = {
        id: contadorID,
        nombre,
        tipo: tipoMayus,
        cantidad,
        valor
    };

    inventario.push(nuevoObjeto);

    res.status(201).json({
        mensaje: "Objeto agregado al inventario.",
        objeto: nuevoObjeto
    });
});

InventarioRouter.patch("/:id/usar", (req, res) => {
    const id = parseInt(req.params.id, 10);

    
    const indice = inventario.findIndex(item => item.id === id);

    if (indice === -1) {
        return res.status(404).json({
            error: "Objeto no encontrado en el inventario."
        });
    }

    const objeto = inventario[indice];

   
    if (objeto.cantidad <= 0) {
        return res.status(400).json({
            error: "No puedes utilizar este objeto porque su cantidad es cero."
        });
    }

    
    objeto.cantidad -= 1;

    
    if (objeto.cantidad === 0) {
        inventario.splice(indice, 1);
        return res.status(200).json({
            mensaje: `Usaste '${objeto.nombre}'. Su cantidad llegó a 0 y fue eliminado del inventario.`
        });
    }

    res.status(200).json({
        mensaje: `Usaste '${objeto.nombre}'.`,
        objeto
    });
});

export default InventarioRouter;