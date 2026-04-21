const express = require('express')
const router = express.Router();
const { validateUsername } = require('./../middlewares/users')
const { validateAuthentication } = require('./../middlewares/auth')
const {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} = require('./../services/users')

//POST
router.post('/', validateAuthentication, validateUsername, createUser)  

//GET   
router.get('/:id', validateAuthentication, getUser)

router.get('/', validateAuthentication, getAllUsers)

//PUT
router.put('/:id', validateAuthentication, updateUser)

//DELETE
router.delete('/:id', validateAuthentication, deleteUser)

module.exports = router;