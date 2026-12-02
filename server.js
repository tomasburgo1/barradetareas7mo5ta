import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
app.use(express.json());

// Lista de tareas
let tareas = [];

// Mostrar todas las tareas
app.get("/tareas", (req, res) => {
    res.render("index");
});

// Agregar una tarea
app.post("/tareas", (req, res) => {

    const nuevaTarea = {
        id: Date.now(),
        nombre: req.body.nombre,
        completada: false
    };

    tareas.push(nuevaTarea);

    res.json(nuevaTarea);
});

// Modificar una tarea
app.put("/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    const tarea = tareas.find(t => t.id === id);

    if (!tarea) {
        return res.status(404).json({
            mensaje: "Tarea no encontrada"
        });
    }

    tarea.nombre = req.body.nombre ?? tarea.nombre;
    tarea.completada = req.body.completada ?? tarea.completada;

    res.json(tarea);
});

// Eliminar una tarea
app.delete("/tareas/:id", (req, res) => {

    const id = Number(req.params.id);

    tareas = tareas.filter(t => t.id !== id);

   res.json({
    mensaje: "Tarea eliminada"
    });

});

const PORT = process.env.PORT || 3000;

// Iniciar servidor
app.listen(PORT, () => {
    console.log(`Servidor funcionando en puerto ${PORT}`);
});