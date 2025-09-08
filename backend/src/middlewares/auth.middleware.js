// const foodpartnerModel = require("../models/foodpartner.model");
// const jwt = require("jsonwebtoken");
// const userModel = require("../models/user.model");


// async function authFoodPartnerMiddleware(req, res, next) {
//     const token = req.cookies.token;
//     if (!token) {
//         return res.status(401).json({
//             message: "please login first"
//         })
//     }
//     try {
//        const decoded = jwt.verify(token, process.env.JWT_SECRET)

//        const foodPartner = await foodpartnerModel.findById(decoded.id); 
//        req.foodPartner = foodPartner;
//          next();
//     }catch (err) {
//         return res.status(401).json({
//             message: "invalid token"
//         })
//     }
// }

// async function authUserMiddleware(req, res, next) {
//     const token = req.cookies.token;
//     if (!token) {
//         return res.status(401).json({
//             message: "please login first"
//         })
//     }
//     try {
//          const decoded = jwt.verify(token, process.env.JWT_SECRET)
//             const user = await userModel.findById(decoded.id);
//             req.user = user;
//             next();
//     }catch (err) {
//         return res.status(401).json({
//             message: "invalid token"
//         })
//     }

// }
// module.exports = {
//     authFoodPartnerMiddleware,
//     authUserMiddleware
// }

const foodpartnerModel = require("../models/foodpartner.model");
const jwt = require("jsonwebtoken");
const userModel = require("../models/user.model");

async function authFoodPartnerMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const foodPartner = await foodpartnerModel.findById(decoded.id);

    if (!foodPartner) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    req.foodPartner = foodPartner; // ✅ safely attach to request
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid token", error: err.message });
  }
}

async function authUserMiddleware(req, res, next) {
  const token = req.cookies.token;
  if (!token) {
    return res.status(401).json({ message: "please login first" });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await userModel.findById(decoded.id);

    if (!user) {
      return res.status(401).json({ message: "Invalid or expired token" });
    }

    req.user = user; // ✅ safely attach
    next();
  } catch (err) {
    return res.status(401).json({ message: "invalid token", error: err.message });
  }
}

module.exports = {
  authFoodPartnerMiddleware,
  authUserMiddleware
};
