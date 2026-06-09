const jwt = require("jsonwebtoken")

module.exports = (req, res, next) => {
    const authHeader = req.headers.authorization   //Bearer <token> 

    if(!authHeader || !authHeader.startsWith("Bearer")){
        return res.status(401).json({message: "Unauthorized! Faulty token provided!"})
    }

    const token = authHeader.split(" ")[1] //Extract the token (body-payload)

    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET) //verify the token and decode th payload
        req.user = decoded  //attach the decoded user info to the request object for use in controllers
        next() // Proceed to the next middleware or route handler
        
    }catch(err){
        return res.status(401).json({message: "Unauthorized! Invalid token!"})
    }
}