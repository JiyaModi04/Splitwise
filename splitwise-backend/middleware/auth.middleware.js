const jwt = require("jsonwebtoken");

const verifyAccesstoken = (req, res, next) => {
    console.log(req);
    try{

        const authHeader = req.headers.authorization;

        if(!authHeader){
            return res.status(401).json({
                message : "Access Token missing"
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(token, "access_key");

        req.user = decoded;
        next();


    }catch(err){

        if (err.name === "TokenExpiredError") {
            return res.status(401).json({
                message: "Access token expired",
                needRefresh: true
            });
        }

            return res.status(401).json({
                message: "Invalid access token"
            });
        }

};

module.exports = { verifyAccesstoken };