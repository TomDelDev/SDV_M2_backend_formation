const userRoutes = require('./users')
const authRoutes = require('./auth')

function initRoutes(app) { //déclarations des routes

    app.use('/user', userRoutes)

    app.use('/', authRoutes)

    app.get('/', (req, res, next) => {
        //middleware
        console.log('middleware 1 homepage');
        return next();
    }, (req, res, next) => {
        //controller
        console.log('Controller homepage');
        res.status(200).json({
            message: "Bienvenu sur la route d'accueil"
        })
    })
}

module.exports = initRoutes