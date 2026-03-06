const router = require("express").Router();
const Service = require("../models/Service");

// Add service
router.post("/", async (req, res) => {
  const service = new Service(req.body);
  await service.save();
  res.json(service);
});

// Get services
router.get("/", async (req, res) => {
  const services = await Service.find();
  res.json(services);
});

module.exports = router;
