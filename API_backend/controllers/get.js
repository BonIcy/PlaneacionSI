const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.DDBB256;
const nombreBase = 'api_academia'
const Profesor = require("../models/Profesores");
const Asignatura = require("../models/Asignaturas");

async function getData(collectionName) {
    if (collectionName === "profesores") {
        return Profesor.find({ dStatus: true })
                .populate("materiasEnsenanza");
    }

    if (collectionName === "asignaturas") {
        return Asignatura.find({ dStatus: true })
                .populate("profesorACargo");
    }

    const Model = require(`../models/${collectionName}`);
    return Model.find({ dStatus: true });
}

module.exports = getData;