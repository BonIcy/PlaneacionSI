const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.DDBB256;
const nombreBase = 'api_academia';

async function postData(collectionName, data) {
    if (collectionName === "asignaturas") {

        const asignatura = await Asignatura.create(data);

        if (data.profesorACargo) {
            await Profesor.updateOne(
                { _id: data.profesorACargo },
                { $addToSet: { materiasEnsenanza: asignatura._id } }
            );
        }

        return asignatura;
    }

    const Model = require(`../models/${collectionName}`);
    return await Model.create(data);
}

module.exports = {
  postData
};
