const { Op } = require('sequelize');
const { Role, dbInstance } = require('../models')

//GET
const getAllRoles = async (req, res) => {
    let queryParam = {}
    if(req.query?.search){
        queryParam = {
            where: {
                type : {
                    [Op.like]: `%${req.query.search}%`
                }
            }
        }
    }
    const roles = await Role.findAll(queryParam);
    const newroles = roles.map((user) => user.clean()) 
    res.status(200).json({
        roles: newroles
    })
}

const getRole = async(req, res) => {
    const roleType = req.params.id
    const role = await Role.findOne({
        where: { role_Type: roleType }
    });
    if(role){
        res.status(200).json({
            role: role.clean()
        })
    } else {
        res.status(404).json({
            message : `Aucun role a été trouvé avec le role Type : ${ id }`
        })
    }
}

//POST
const createRole = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { role_Type, nom, description, type } = req.body;

        const roleType = await Role.findOne({
            where: { role_Type: role_Type },
            transaction  // 👈 manquait ici
        });

        if (roleType) {
            await transaction.rollback();
            return res.status(400).json({
                message: "Error: this role_Type already exists"
            });
        }

        const role = await Role.create({
            role_Type,
            nom,
            description,
            type: type.toUpperCase().replace(/\s+/g, "_")
        }, { transaction });

        await transaction.commit();
        return res.status(201).json({ role: role.clean() });
    } catch(err) {
        await transaction.rollback();
        return res.status(400).json({
            message: "Error on role creation",
            stacktrace: err.errors
        });
    }
};

// PUT
const updateRole = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { nom, description, type } = req.body;
        const roleType = req.params.id;

        const fieldsToUpdate = {};
        if (nom)         fieldsToUpdate.nom         = nom;
        if (description) fieldsToUpdate.description = description;
        if (type)        fieldsToUpdate.type        = type.toUpperCase().replace(/\s+/g, "_"); // 👈

        const status = await Role.update(fieldsToUpdate, {
            where: { role_Type: roleType },
            transaction
        });

        await transaction.commit();
        return res.status(200).json({
            message: "Successfully updated",
            status: status
        });
    } catch (err) {
        await transaction.rollback();
        return res.status(400).json({
            message: "Error on role update",
            stacktrace: err.errors
        });
    }
};

//DELETE
const deleteRole = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const roleType = req.params.id
        const status = await Role.destroy({ 
            where: { role_Type : roleType},
            transaction
        })

        transaction.commit();    
        return res.status(200).json({
            message: "successfuly deleted",
            status: status
        })
    } catch(err){
        transaction.rollback();
        return res.status(400).json({
            message: "Error on role delete",
            stacktrace: err.errors
        })
    }
}


module.exports = {
    createRole,
    getRole,
    getAllRoles,
    deleteRole
}