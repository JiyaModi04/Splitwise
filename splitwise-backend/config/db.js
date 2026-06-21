const { Sequelize } = require("sequelize");

const sequelize = new Sequelize (
    "splitwise_db",     //Database 
    "postgres",         //username
    "user@123",
    {
        host : "localhost",
        dialect : "postgres",
        port : 5432,
    }
);

sequelize.authenticate()
.then(() => {
    console.log("Database Connected Successfully");
})
.catch((err) => {
    console.log("Error Connecting Database",err.message);
});

module.exports = sequelize;