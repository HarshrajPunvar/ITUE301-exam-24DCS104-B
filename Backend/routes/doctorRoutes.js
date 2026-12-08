
const express = require("express");
const router = express.Router();

const {
  getDoctors,
  updateDoctor
} = require("../controllers/doctorController");

const authGuard = require("../middleware/authGuard");
const authorize = require("../middleware/authorize");

// Public: Get doctors
router.get("/", getDoctors);

// Doctor only: Update doctor profile
router.patch("/:id", authGuard, authorize("doctor"), updateDoctor);

module.exports = router;
