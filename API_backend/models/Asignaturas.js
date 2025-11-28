const mongoose = require('mongoose');

const asignaturaSchema = new mongoose.Schema({
    nombre: String,
    descripcion: String,
    profesorACargo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'profesores'
    },
    horarioClases: String,
    materialEstudio: [String],
    dStatus: {
        type: Boolean,
        default: true
    }
});

const Asignatura = mongoose.model('asignaturas', asignaturaSchema);

module.exports = Asignatura;
