const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const taskController = require("../controllers/taskController");

router.use(auth);
router.post("/", taskController.createTask);
router.get("/", taskController.listTasks);
router.post("/:id/complete", taskController.completeTask);

module.exports = router;
