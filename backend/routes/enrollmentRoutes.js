const express = require("express");
const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    enrollCourse,
    getMyCourses,
    cancelEnrollment
} = require("../controller/enrollmentController");

router.use(authMiddleware);

router.post("/:courseId", enrollCourse);
router.get("/my-courses", getMyCourses);
router.delete("/:id", cancelEnrollment);

module.exports = router;