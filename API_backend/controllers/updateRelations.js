const Asignatura = require("../models/Asignaturas");
const Profesor = require("../models/Profesores");

async function updateRelations() {
  try {
    const asignaturas = await Asignatura.find();

    const map = {};

    asignaturas.forEach(asig => {
      const prof = asig.profesorACargo?.toString();
      if (prof) {
        if (!map[prof]) map[prof] = [];
        map[prof].push(asig._id);
      }
    });

    const updates = [];
    for (const profId in map) {
      const update = await Profesor.findByIdAndUpdate(
        profId,
        { materiasEnsenanza: map[profId] },
        { new: true }
      );

      updates.push(update);
    }

    return {
      message: "Relaciones profesor-asignaturas reconstruidas correctamente",
      updates
    };

  } catch (error) {
    throw new Error("Error al actualizar relaciones: " + error.message);
  }
}

module.exports = updateRelations;
