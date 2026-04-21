const { Op } = require('sequelize');
const { User, dbInstance } = require('../models')
const bcrypt = require('bcrypt')
require('dotenv').config()

//GET
const getAllUsers = async (req, res) => {
    let queryParam = {}
    if(req.query?.search){
        queryParam = {
            where: {
                username : {
                    [Op.like]: `%${req.query.search}%`
                }
            }
        }
    }
    const users = await User.findAll(queryParam);
    const newusers = users.map((user) => user.clean()) 
    res.status(200).json({
        users: newusers
    })
}

const getUser = async(req, res) => {
    const id = req.params.id
    const user = await User.findOne({
        where: { user_Id: id }
    });
    if(user){
        res.status(200).json({
            user: user.clean()
        })
    } else {
        res.status(404).json({
            message : `Aucun utilisateur a été trouvé avec l'ID : ${ id }`
        })
    }
}

//POST
const createUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { username, password, email, role_Type } = req.body
        const hashedpassword = await bcrypt.hash(password, parseInt(process.env.BCRYPT_SALT) || 10);
        const user = await User.create({
            username,
            password: hashedpassword,
            email,
            role_Type,
        }, { transaction })
        transaction.commit();
        return res.status(201).json({ user: user.clean() })
    } catch(err){
        transaction.rollback();
        return res.status(400).json({
            message: "Error on user creation",
            stacktrace: err.errors
        })
    }
}


// PUT
const updateUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const { username, password, email, role_Type } = req.body;
        const user_id = req.params.id;

        // Construire l'objet uniquement avec les champs fournis
        const fieldsToUpdate = {};
        if (username)   fieldsToUpdate.username  = username;
        if (email)      fieldsToUpdate.email      = email;
        if (role_Type)  fieldsToUpdate.role_Type  = role_Type;
        if (password) {
            fieldsToUpdate.password = await bcrypt.hash(
                password,
                parseInt(process.env.BCRYPT_SALT) || 10
            );
        }

        const status = await User.update(fieldsToUpdate, {
            where: { user_Id: user_id },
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
            message: "Error on user update",
            stacktrace: err.errors
        });
    }
};

//DELETE
const deleteUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const user_id = req.params.id
        const status = await User.destroy({ 
            where: { user_Id : user_id},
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
            message: "Error on user delete",
            stacktrace: err.errors
        })
    }
}

module.exports = {
   getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
}