const jwt = require("jsonwebtoken");

const auth = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) {
    return res.status(401).json({ message: "Login first!" });
  }

  try {
    const decoded = jwt.verify(token, process.env.ACCESS_TOKEN);
    req.user = decoded;
    next();
  } catch (err) {
    console.log(err.name, err.message); // shows the real reason
    if (err.name === "TokenExpiredError") {
      return res.status(401).json({ message: "Session expired, login again" });
    }
    return res.status(401).json({ message: "Login first!" });
  }
};



module.exports = auth;