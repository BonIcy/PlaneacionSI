const { MongoClient, ObjectId } = require('mongodb');
require('dotenv').config();
const Asignatura = require("../models/Asignaturas");
const Profesor = require("../models/Profesores");

const uri = process.env.DDBB256;
const nombreBase = 'api_academia';
require("dotenv").config();


async function updateData(collectionName, itemId, newData) {

    if (collectionName === "asignaturas") {

        const oldAsig = await Asignatura.findById(itemId);
        if (!oldAsig) throw new Error("Asignatura no encontrada");

        if (
            newData.profesorACargo &&
            String(newData.profesorACargo) !== String(oldAsig.profesorACargo)
        ) {
            if (oldAsig.profesorACargo) {
                await Profesor.updateOne(
                    { _id: oldAsig.profesorACargo },
                    { $pull: { materiasEnsenanza: itemId } }
                );
            }
            await Profesor.updateOne(
                { _id: newData.profesorACargo },
                { $addToSet: { materiasEnsenanza: itemId } }
            );
        }

        return Asignatura.findByIdAndUpdate(itemId, newData, { new: true });
    }
    let Model;
    if (collectionName === "profesores") {
        Model = Profesor;
    } 
    else if (collectionName === "asignaturas") {
        Model = Asignatura;
    } 
    else {
        Model = require(`../models/${collectionName}`);
    }

    return Model.findByIdAndUpdate(itemId, newData, { new: true });
}






module.exports = {
  updateData
};
