const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();

const uri = process.env.DDBB256;
const nombreBase = 'api_academia';

const Asignatura = require("../models/Asignaturas");
const Profesor = require("../models/Profesores");

async function deleteData(collectionName, itemId) {

    if (collectionName === "asignaturas") {
        const asig = await Asignatura.findById(itemId);
        if (!asig || asig.dStatus === false) {
            return { ok: false, message: "La asignatura no existe o ya está desactivada" };
        }
        if (asig.profesorACargo) {
            await Profesor.updateOne(
                { _id: asig.profesorACargo },
                { $pull: { materiasEnsenanza: asig._id } }
            );
        }
    }
    const Model = require(`../models/${collectionName}`);
    
    const result = await Model.findByIdAndUpdate(
        itemId,
        { dStatus: false },
        { new: true }
    );

    if (!result) {
        return { ok: false, message: `Elemento con ID ${itemId} no encontrado` };
    }

    return { ok: true, message: "Elemento desactivado exitosamente", data: result };
}


module.exports = {
  deleteData
};

