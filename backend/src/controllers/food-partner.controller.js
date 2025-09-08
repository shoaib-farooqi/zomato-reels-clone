const foodPartnerModel = require("../models/foodpartner.model");
const foodModel = require("../models/food.model");
async function getFoodPartnerById(req, res) {
    const foodPartnerId = req.params.id;

    const foodPartner = await foodPartnerModel.findById(foodPartnerId);
    const foodItemsByFoodPartner = await foodModel.find({ foodPartner: foodPartnerId });

    if (!foodPartner) {
        return res.status(404).json({ message: "Food partner not found" });
    }
    res.status(200).json({ 
    message: "Food partner fetched successfully",
    foodPartner: {
        ...foodPartner.toObject(),
        foodItems: foodItemsByFoodPartner
    }
    });
}


module.exports = {
    getFoodPartnerById
};

// const foodPartnerModel = require("../models/foodpartner.model");

// async function getFoodPartnerById(req, res) {
//   try {
//     const { id } = req.params;
//     const foodPartner = await foodPartnerModel.findById(id);

//     if (!foodPartner) {
//       return res.status(404).json({ message: "Food partner not found" });
//     }

//     res.status(200).json({
//       message: "Food partner fetched successfully",
//       foodPartner, // <-- matches your frontend `response.data.foodPartner`
//     });
//   } catch (err) {
//     res.status(500).json({ message: "Server error", error: err.message });
//   }
// }

// module.exports = {
//   getFoodPartnerById,
// };
