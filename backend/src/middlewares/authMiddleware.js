import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if(!token) return res.status(401).json({success: false, message: "No Token, Authorization denied!"});

  try{
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  }catch(err){
    return res.status(401).json({success: false, message: "Authorization failed, Invalid token!"});
  }
};