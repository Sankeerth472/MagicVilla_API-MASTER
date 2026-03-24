// Configuration file for MagicVilla_API application. It contains settings for the application, database, and JWT authentication.

const config = {
    app: {
        port: process.env.PORT || 3000,
        environment: process.env.NODE_ENV || 'development',
    },
    database: {
        uri: process.env.DATABASE_URI || 'mongodb://localhost:27017/magicvilla',
    },
    jwt: {
        secret: process.env.JWT_SECRET || 'your_jwt_secret',
        expiresIn: process.env.JWT_EXPIRES_IN || '1h',
    },
};

module.exports = config;