const express = require('express')
const router = express.Router();
const { validateAuthentication } = require('../middlewares/auth')
const {
    getAllRoles,
    getRole,
    createRole,
    updateRole,
    deleteRole
} = require('../services/roles')

//POST
router.post('/', validateAuthentication, createRole)  

//GET   
router.get('/:id', validateAuthentication, getRole)

router.get('/', validateAuthentication, getAllRoles)

//PUT
router.put('/:id', validateAuthentication, updateRole)

//DELETE
router.delete('/:id', validateAuthentication, deleteRole)

module.exports = router;