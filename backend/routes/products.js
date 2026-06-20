
const express = require("express");
const Product = require("../models/Product");
const auth = require("../middleware/auth");
const role = require("../middleware/role");

const router = express.Router();

router.get("/", async (req, res) => {
  res.json(await Product.find());
});

router.post("/", auth, role("admin"), async (req, res) => {
  const p = await Product.create(req.body);
  res.json(p);
});

module.exports = router;
