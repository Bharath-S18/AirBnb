const path = require("path");
require("dotenv").config({ path: path.join(__dirname, "../.env") });
const mongoose = require("mongoose");
const initData = require("./data.js");
const Listing = require("../models/listing.js");
const User = require("../models/user.js");

const DB_URL = process.env.ATLASDB_URL || "mongodb://127.0.0.1:27017/Airbnb";

let categoryAll = [
  "Beachfront",
  "Cabins",
  "Omg",
  "Lake",
  "Design",
  "Amazing Pools",
  "Farms",
  "Amazing Views",
  "Rooms",
  "Lakefront",
  "Tiny Homes",
  "Countryside",
  "Treehouse",
  "Trending",
  "Tropical",
  "National Parks",
  "Casties",
  "Camping",
  "Top Of The World",
  "Luxe",
  "Iconic Cities",
  "Earth Homes",
];

async function initDB() {
  await mongoose.connect(DB_URL);
  console.log("Connected to DB");

  let demoUser = await User.findOne({ username: "bharath" });
  if (!demoUser) {
    demoUser = new User({
      email: "bharath@example.com",
      username: "bharath",
      fName: "Bharath",
      lName: "Admin",
      image: {
        url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80",
        filename: "default_user",
      },
    });
    demoUser = await User.register(demoUser, "password123");
    console.log("Created demo user: bharath (password: password123)");
  }

  await Listing.deleteMany({});
  const listingsToInsert = initData.data.map((obj) => ({
    ...obj,
    owner: demoUser._id,
    category: [
      `${categoryAll[Math.floor(Math.random() * 22)]}`,
      `${categoryAll[Math.floor(Math.random() * 22)]}`,
    ],
  }));
  await Listing.insertMany(listingsToInsert);
  console.log("Data was initialized successfully with", listingsToInsert.length, "listings!");

  await mongoose.connection.close();
  process.exit(0);
}

initDB().catch((err) => {
  console.error("Error initializing DB:", err);
  process.exit(1);
});
