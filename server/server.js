require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');

const app = express();

app.get('/api/weather', async (req, res) => {
  try {
    const city = req.query.city || 'Toronto';

     const response = await axios.get('https://api.openweathermap.org/data/2.5/weather', {
      params: {
        q: city,
        units: 'metric',
        appid: process.env.API_KEY,
      },
    });

    res.json(response.data);


  } catch (err) {
    res.status(500).json({ message: 'error' });

  }
});

const PORT = process.env.PORT || 5000;
app.use(express.static(path.join(__dirname, '../client/dist')));
app.listen(PORT, () => console.log('server on... http://localhost:5000'));
