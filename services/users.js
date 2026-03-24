const { Op } = require('sequelize');
const { User, dbInstance } = require('../models')

//GET
const getAllUsers = async (req, res) => {
    let queryParam = {}
    if(req.query?.search){
        queryParam = {
            where: {
                firstname : {
                    [Op.like]: `%${req.query.search}%`
                }
            }
        }
    }
    const users = await User.findAll(queryParam);
    res.status(200).json({
        users
    })
}

const getUser = async(req, res) => {
    const id = req.params.id
    const user = await User.findOne({
        where: { id }
    });
    if(user){
        res.status(200).json({
            user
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
        const {username, password, firstname, lastname, email} = req.body
        const user = await User.create({
            username,
            password,
            firstname,
            lastname,
            email
        }, { transaction })

        transaction.commit();
        return res.status(201).json({
            user
        })
    } catch(err){
        transaction.rollback();
        return res.status(400).json({
            message: "Error on user creation",
            stacktrace: err.errors
        })
    }
}

//PUT
const updateUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const {username, password, firstname, lastname, email} = req.body
        const user_id = req.params.id
        const status = await User.update({
            username,
            password,
            firstname,
            lastname,
            email
        }, { 
            where: { id : user_id},
            transaction 
        })

        transaction.commit();    
        return res.status(200).json({
            message: "successfuly updated",
            status: status
        })
    } catch(err){
        transaction.rollback();
        return res.status(400).json({
            message: "Error on user update",
            stacktrace: err.errors
        })
    }
}

//DELETE
const deleteUser = async (req, res) => {
    const transaction = await dbInstance.transaction();
    try {
        const user_id = req.params.id
        const status = await User.destroy({ 
            where: { id : user_id},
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