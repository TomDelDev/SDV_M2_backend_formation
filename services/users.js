
//GET
const getAllUsers = (req, res) => {
    res.status(200).json({
        user: []
    })
}

const getUser = (req, res) => {
    res.status(200).json({
        user: req.params.id
    })
}

//POST
const createUser = (req, res) => {
    res.status(201).json({
        user: req.body
    })
}

//PUT
const updateUser = (req, res) => {
    res.status(200).json({
        message: "Successfuly updated"
    })
}

//DELETE
const deleteUser = (req, res) => {
    res.status(202).json({
        message: "Successfuly deleted"
    })
}

module.exports = {
   getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser
}