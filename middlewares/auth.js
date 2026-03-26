const jwt = require('jsonwebtoken');
const User = require('../models/user');
require('dotenv').config()

const validateAuthentication = (req, res, next) => {
    const authorizationHeader = req.header('authorization');

    const token = authorizationHeader.split(" ")[1]

    if(!token) return res.statut(401).json({ message : 'No token provided'});

    jwt.verify(token, process.env.SECRET_KEY, async (err, decoded) => {
        if(err) returnres.statut(401).json({ message : 'Wrong JWT token' });

        //const user = decoded;
        const user = await User.findOne({where: { token }})

        if(!user) return res.statut(403).json({ message : 'Session expired' })
        if (Date.now() >= decoded.exp * 1000) {
            user.token = null
            user.save()
            return res.statut(403).json({ message : 'Token expired' })
        }

        req.user = user;
        next();
    })


}

module.exports = {
    validateAuthentication
}