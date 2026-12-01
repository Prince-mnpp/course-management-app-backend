
const Enrollment = require("../models/Enrollment");
const Course = require("../models/Course");

// ENROLL IN COURSE
const enrollCourse = async (req, res) => {
    try {
        const { courseId } = req.params;
        const studentId = req.user.id;

        const course = await Course.findById(courseId);

        if (!course) {
            return res.status(404).json({
                message: "Course not found"
            });
        }

        const existing = await Enrollment.findOne({
            student: studentId,
            course: courseId
        });

        if (existing) {
            return res.status(400).json({
                message: "Already enrolled in this course"
            });
        }

        const enrollment = await Enrollment.create({
            student: studentId,
            course: courseId
        });

        res.status(201).json({
            message: "Enrolled successfully",
            enrollment
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// GET MY ENROLLED COURSES
const getMyCourses = async (req, res) => {
    try {
        const enrollments = await Enrollment.find({
            student: req.user.id
        }).populate("course");

        res.status(200).json({
            enrollments
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// CANCEL ENROLLMENT
const cancelEnrollment = async (req, res) => {
    try {
        const enrollment = await Enrollment.findOneAndDelete({
            _id: req.params.id,
            student: req.user.id
        });

        if (!enrollment) {
            return res.status(404).json({
                message: "Enrollment not found"
            });
        }

        res.status(200).json({
            message: "Enrollment cancelled successfully"
        });

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

module.exports = {
    enrollCourse,
    getMyCourses,
    cancelEnrollment
};
