const express = require('express');
const dotenv = require('dotenv');

dotenv.config();

const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
} = require('./DBOperations');

const app = express();
app.use(express.json());

app.get(['/allcourses', '/courses'], async (req, res) => {
    try {
        res.json(await getAllCourses());
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.get('/courses/:id', async (req, res) => {
    try {
        const course = await getCourseById(req.params.id);
        if (!course) {
            return res.status(404).json({ error: 'Course not found' });
        }
        res.json(course);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});
app.post('/courses', async (req, res) => {
    const { course_name, description, start_date, end_date, total_planned_hours } = req.body;
    try {
        const newCourseId = await createCourse(course_name, description, start_date, end_date, total_planned_hours);
        res.status(201).json({ course_id: newCourseId });
    } catch (err) {
        sendDatabaseError(res, err);
    }
});


app.put('/courses/:id', async (req, res) => {
    const { course_name, description, start_date, end_date, total_planned_hours } = req.body;   
    try {
        const updatedCourse = await updateCourse(req.params.id, course_name, description, start_date, end_date, total_planned_hours);
        res.json(updatedCourse);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.patch('/courses/:id/status', async (req, res) => {
    const { status } = req.body;    
    try {
        const updatedCourse = await updateCourseStatus(req.params.id, status);
        res.json(updatedCourse);
    } catch (err) {
        sendDatabaseError(res, err);
    }
});

app.delete('/courses/:id', async (req, res) => {
    try {
        const deletedCourse = await deleteCourse(req.params.id);
        res.json(deletedCourse);
    } catch (err) {
        sendDatabaseError(res, err);
    }       
});

app.get('/courses/status/:status', async (req, res) => {
    try {
        const courses = await getCoursesByStatus(req.params.status);
        res.json(courses);
    } catch (err) {
        sendDatabaseError(res, err);
    }
}); 

const PORT = process.env.PORT || 3000;
if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Courses Management API listening on port ${PORT}`);
    });
}

module.exports = app;
