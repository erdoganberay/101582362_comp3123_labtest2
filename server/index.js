require('dotenv').config();
const express = require('express');

const app = express();

app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'Toronto';
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${process.env.API_KEY}`;
    const response = await fetch(url); 

    const data = await response.json();
    res.status(response.status).json(data);

  } catch (err) {
    res.status(500).json({ message: 'error' });

  }
});

app.listen(5000, () => console.log('server on... http://localhost:5000'));
