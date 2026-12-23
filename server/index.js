import cors from "cors";
import dotenv from "dotenv";
import express from "express";
import mongoose from "mongoose";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const seedDishes = [
  { id: 1, name: "Margherita Pizza", category: "Italian", price: 349, rating: 4.9, time: "20 min", image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=900&q=80" },
  { id: 2, name: "Garden Veggie Pizza", category: "Italian", price: 449, rating: 4.8, time: "22 min", image: "https://images.unsplash.com/photo-1579751626657-72bc17010498?auto=format&fit=crop&w=900&q=80" },
  { id: 3, name: "Paneer Tikka Pizza", category: "Italian", price: 499, rating: 4.9, time: "25 min", image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80" },
  { id: 4, name: "Mumbai Vada Pav", category: "Indian", price: 200, rating: 4.9, time: "12 min", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80" },
  { id: 5, name: "Masala Dosa", category: "Indian", price: 249, rating: 4.8, time: "20 min", image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?auto=format&fit=crop&w=900&q=80" },
  { id: 6, name: "Pav Bhaji", category: "Indian", price: 299, rating: 4.8, time: "18 min", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80" },
  { id: 7, name: "Vegetable Biryani", category: "Indian", price: 399, rating: 4.7, time: "30 min", image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&w=900&q=80" },
  { id: 8, name: "Paneer Tikka Masala", category: "Indian", price: 449, rating: 4.8, time: "28 min", image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=900&q=80" },
  { id: 9, name: "Chole Bhature", category: "Indian", price: 279, rating: 4.8, time: "25 min", image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=900&q=80" },
  { id: 10, name: "Vegetable Samosa", category: "Indian", price: 220, rating: 4.7, time: "15 min", image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=900&q=80" },
  { id: 11, name: "Garden Pesto Bowl", category: "Healthy", price: 379, rating: 4.7, time: "20 min", image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=80" },
  { id: 12, name: "Veggie Tacos", category: "Mexican", price: 329, rating: 4.6, time: "18 min", image: "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?auto=format&fit=crop&w=900&q=80" },
  { id: 13, name: "Paneer Butter Masala", category: "Indian", price: 479, rating: 4.9, time: "30 min", image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&w=900&q=80" },
  { id: 14, name: "Dal Tadka", category: "Indian", price: 299, rating: 4.7, time: "25 min", image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&w=900&q=80" },
  { id: 15, name: "Veg Hakka Noodles", category: "Chinese", price: 349, rating: 4.6, time: "20 min", image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=900&q=80" },
  { id: 16, name: "Veg Manchurian", category: "Chinese", price: 399, rating: 4.7, time: "25 min", image: "https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&w=900&q=80" },
  { id: 17, name: "Mushroom Risotto", category: "Italian", price: 549, rating: 4.8, time: "35 min", image: "https://images.unsplash.com/photo-1476124369491-e7addf5db371?auto=format&fit=crop&w=900&q=80" },
  { id: 18, name: "Vegetable Lasagna", category: "Italian", price: 599, rating: 4.8, time: "40 min", image: "https://images.unsplash.com/photo-1574894709920-11b28e7367e3?auto=format&fit=crop&w=900&q=80" },
  { id: 19, name: "Quinoa Avocado Bowl", category: "Healthy", price: 449, rating: 4.7, time: "18 min", image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=80" },
  { id: 20, name: "Falafel Hummus Plate", category: "Healthy", price: 429, rating: 4.8, time: "22 min", image: "https://images.unsplash.com/photo-1593001874117-c99c800e3eb2?auto=format&fit=crop&w=900&q=80" }
];

const dishSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  category: { type: String, required: true, trim: true },
  price: { type: Number, required: true, min: 200, max: 800 },
  rating: { type: Number, default: 4.8, min: 0, max: 5 },
  time: { type: String, default: "20 min" },
  image: { type: String, default: "" },
  vegetarian: { type: Boolean, default: true }
}, { timestamps: true });

const Dish = mongoose.models.Dish || mongoose.model("Dish", dishSchema);
let memoryDishes = seedDishes.map((dish) => ({ ...dish }));
let databaseConnected = false;

const publicDish = (dish) => {
  const object = typeof dish.toObject === "function" ? dish.toObject() : dish;
  return { ...object, id: object._id?.toString() || object.id };
};

app.get("/api/health", (_req, res) => res.json({ status: "ok", database: databaseConnected ? "connected" : "disconnected" }));

app.get("/api/dishes", async (req, res) => {
  try {
    const category = req.query.category;
    const search = (req.query.search || "").trim();
    let dishes;
    if (databaseConnected) {
      const filter = {};
      if (category && category !== "All") filter.category = category;
      if (search) filter.name = { $regex: search, $options: "i" };
      dishes = await Dish.find(filter).sort({ createdAt: 1 });
    } else {
      dishes = memoryDishes.filter((dish) =>
        (!category || category === "All" || dish.category === category) &&
        (!search || dish.name.toLowerCase().includes(search.toLowerCase()))
      );
    }
    res.json(dishes.map(publicDish));
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

app.post("/api/dishes", async (req, res) => {
  try {
    if (!databaseConnected) {
      if (!req.body.name?.trim() || !req.body.category?.trim() || req.body.price === undefined || Number(req.body.price) < 200 || Number(req.body.price) > 800) {
        return res.status(400).json({ message: "Name, category, and a price from ₹200 to ₹800 are required." });
      }
      const dish = { ...req.body, id: Math.max(0, ...memoryDishes.map((item) => Number(item.id) || 0)) + 1 };
      memoryDishes.push(dish);
      return res.status(201).json(publicDish(dish));
    }
    const dish = await Dish.create(req.body);
    res.status(201).json(publicDish(dish));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.put("/api/dishes/:id", async (req, res) => {
  try {
    if (!databaseConnected) {
      const index = memoryDishes.findIndex((dish) => String(dish.id) === req.params.id);
      if (index === -1) return res.status(404).json({ message: "Dish not found" });
      if (req.body.price !== undefined && (Number(req.body.price) < 200 || Number(req.body.price) > 800)) {
        return res.status(400).json({ message: "Price must be from ₹200 to ₹800." });
      }
      memoryDishes[index] = { ...memoryDishes[index], ...req.body, id: memoryDishes[index].id };
      return res.json(publicDish(memoryDishes[index]));
    }
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid dish id" });
    const dish = await Dish.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!dish) return res.status(404).json({ message: "Dish not found" });
    res.json(publicDish(dish));
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

app.delete("/api/dishes/:id", async (req, res) => {
  try {
    if (!databaseConnected) {
      const index = memoryDishes.findIndex((dish) => String(dish.id) === req.params.id);
      if (index === -1) return res.status(404).json({ message: "Dish not found" });
      memoryDishes.splice(index, 1);
      return res.status(204).end();
    }
    if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid dish id" });
    const dish = await Dish.findByIdAndDelete(req.params.id);
    if (!dish) return res.status(404).json({ message: "Dish not found" });
    res.status(204).end();
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

const start = async () => {
  const mongoUri = process.env.MONGO_URI;
  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri);
      databaseConnected = true;
      const count = await Dish.countDocuments();
      if (count === 0) await Dish.insertMany(seedDishes.map(({ id, ...dish }) => dish));
      console.log("MongoDB connected");
    } catch (error) {
      console.error("MongoDB connection failed:", error.message);
    }
  }
  const port = process.env.PORT || 5000;
  app.listen(port, () => console.log(`Foody API running on http://localhost:${port}`));
};

start();
