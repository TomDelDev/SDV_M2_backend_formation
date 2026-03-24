const express = require('express')
const router = express.Router();
const { validateUsername } = require('./../middlewares/users')
const {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
} = require('./../services/users')

//POST
router.post('/', validateUsername, createUser)  

//GET   
router.get('/:id', getUser)

router.get('/', getAllUsers)

//DELETE
router.delete('/:id', deleteUser)

//PUT
router.put('/:id', updateUser)

module.exports = router;