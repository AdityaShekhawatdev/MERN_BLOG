const jwt = require("jsonwebtoken");

const verifyToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        message: "Access denied",
      });
    }

    const token = authHeader.split(" ")[1]; 
    

    const decode = jwt.verify(token, process.env.JWT_SECRET);
    

    req.user = decode;

    next();
  } catch (error) {
    console.log("Error in auth middleware:", error.message);
    return res.status(403).json({ message: "Invalid or expired token." });
  }
};

module.exports = verifyToken
