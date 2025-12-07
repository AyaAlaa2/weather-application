const express = require("express");
const cors = require("cors");
const app = express();

const port = process.env.PORT || 3001;

app.use(cors());

const { forecast } = require("./tools/forecast");
const { geocode } = require("./tools/geocode");
app.get("/weather", (req, res) => {
  if (req.query.address) {
    geocode(req.query.address, (error, data) => {
      if (error) {
        return res.send({ error });
      }
      forecast(data.longtitude, data.latitude, (error, data) => {
        if (error) return res.send({ error });
        res.send({ forecast: data });
      });
    });
  } else {
    res.send({ error: "You must enter an address" });
  }
});

app.listen(port, () => {
  console.log("The project id initialized at port 3001");
});
