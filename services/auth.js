const { User } = require("../models")
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const { mail } = require("../utils/mailer")
require('dotenv').config()

const login = async (req, res) => {
    try {
        const { username, password } = req.body

        const user = await User.findOne({
            where: {
                username
            }
        })

        if(!user) return res.status(404).json({ message: 'User not found' });

        const isPasswordValid = await bcrypt.compare(password, user.password);
        if(!isPasswordValid) return res.status(401).json({ message: 'Incorrect password' });

        const token = jwt.sign({ user: user.clean() }, process.env.SECRET_KEY, { expiresIn: '1h' })

        user.token = token
        //console.log(user.token)
        user.save()

        const mailStatus = await mail(
            `${user.username} <${user.email}>`,
            'Notification de connexion',
            `Bonjour ${user.username}, une nouvelle connexion à votre compte à été enregistrée`,
            `<h2>Bonjour ${user.username} !</h2><br><p>Une nouvelle connexion à votre compte a été enregistrée.`
        );
        if(mailStatus !== true) console.log('Login notification not send')

        return res.status(200).json({
            token,
        });
    } catch (error) {
        return res.status(400).json({
            message: "Erreur on login",
            newError: error.message
        })
    }
}

const logout = async (req, res) => {
    req.user.token = null
    req.user.save()

    return res.status(200).json({ message: 'unlogged !'});
}

module.exports = {
   login,
   logout
}