const express = require("express");
const jwt = require("jsonwebtoken");
const router = express.Router();

// middleware to verify token
function auth(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader)
    return res.status(401).json({ msg: "No token provided" });

  const token = authHeader.split(" ")[1]; // "Bearer token"
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // attach user info to request
    next();
  } catch (err) {
    return res.status(401).json({ msg: "Invalid token" });
  }
}

// protected route
router.get("/", auth, (req, res) => {
  res.json({ msg: "Token valid", userId: req.user.id });
});

module.exports = router;