const foodModel = require("../models/food.model");
const storageService = require("../services/storage.service");
const {v4: uuidv4} = require("uuid");
const likeModel = require("../models/likes.model");
const saveModel = require("../models/save.model");

async function createFood(req, res) {
 
 const fileUploadResult = await storageService.uploadFile(req.file.buffer, uuidv4())
    
 const foodItems = await foodModel.create({
    name: req.body.name,
    video: fileUploadResult.url,
    description: req.body.description,
    foodPartner: req.foodPartner._id
    })
 res.status(201).json({
    message: "food item created successfully",
    food: foodItems
    })
}

async function getFoodItems(req, res) {
const foodItems = await foodModel.find({})
 res.status(200).json({
    message: "food items fetched successfully",
     foodItems
    })
}

async function likeFood(req, res) {
  try {
    const { foodId } = req.body;
    const user = req.user;

    if (!foodId) {
      return res.status(400).json({ message: "foodId is required" });
    }

    const isAlreadyLiked = await likeModel.findOne({
      food: foodId,
      user: user._id
    });

    if (isAlreadyLiked) {
      await likeModel.deleteOne({ user: user._id, food: foodId });
      await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: -1 } });

      return res.status(200).json({ message: "food unliked successfully" , like: false });
    }

    const like = await likeModel.create({ food: foodId, user: user._id });
    await foodModel.findByIdAndUpdate(foodId, { $inc: { likeCount: 1 } });

    res.status(201).json({
      message: "food liked successfully",
      like : true
    });
  } catch (error) {
    console.error("Error in likeFood:", error);
    res.status(500).json({ message: "Internal server error" });
  }
}


async function saveFood(req, res) {
 const { foodId } = req.body;
    const user = req.user;

    const isAlreadySaved = await saveModel.findOne({
        food: foodId,
        user: user._id
    });
    if (isAlreadySaved) {
        await saveModel.deleteOne({
            user: user._id,
            food: foodId
        });

        await foodModel.findByIdAndUpdate(foodId, {
            $inc: { saveCount: -1 }
        });

        return res.status(200).json({
            message: "Food unsaved successfully",
            save : false
        });
    }
    const save = await saveModel.create({
        food: foodId,
        user: user._id
    });

    await foodModel.findByIdAndUpdate(foodId, {
        $inc: { saveCount: 1 }
    });
    res.status(201).json({
        message: "Food saved successfully",
        save: true
    });

}

async function getSavedFoods(req, res) {
    const user = req.user;
    const savedFoods = await saveModel.find({ user: user._id }).populate('food');
    if (!savedFoods || savedFoods.length === 0) {
        return res.status(404).json({
            message: "No saved foods found"
        });
    }
        res.status(200).json({
            message: "Saved foods fetched successfully",
            savedFoods
        });
    }






    module.exports = {
    createFood,
    getFoodItems,
    likeFood,
    saveFood,
    getSavedFoods
}
