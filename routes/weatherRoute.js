const express = require("express");
const axios = require("axios");

const router = express.Router();

router.get("/:city", async (req, res) => {
  try {

    const city = req.params.city;   
    const apiKey = process.env.VITE_API_KEY || "96a77db634b7975f79bc45c8461e7b95";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    const response = await axios.get(url);

    res.json(response.data);
  } catch (error) {
    console.error("Error fetching weather data:", error.response ? error.response.data : error.message);
    res.status(500).json({
      message: "City not found",
    });
  }
});

module.exports = router;