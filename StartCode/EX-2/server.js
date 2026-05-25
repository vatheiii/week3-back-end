// server.js
import express from 'express';
import courses from "./course.js";
import log from "./log.js";
import validate from './validate.js';
const app = express();
const PORT = 3000;

// Route: GET /departments/:dept/courses

app.get('/departments/:dept/courses', (req, res) => {
    const { dept } = req.params;
    const { level, minCredits, maxCredits, semester, instructor } = req.query;
    // Implementing the filter logic
    // Hint: Use the filter method to filter the courses array based on the provided criteria

    const min = minCredits !== undefined ? parseInt(minCredits) : null;
    const max = maxCredits !== undefined ? parseInt(maxCredits) : null;

    if(min !== null && isNaN(min)) {
        return res.status(400).json({ error: 'Invalid minCredits value must be an integer' });
    }

    if(max !== null && isNaN(max)) {
        return res.status(400).json({ error: 'Invalid maxCredits value must be an integer' });
    }

    if(min !== null && max !== null && min > max) {
        return res.status(400).json({ error: 'minCredits cannot be greater than maxCredits' });
    }


const filteredCourses = courses.filter(course => {

    if(course.department.toLowerCase() !== dept.toLowerCase()) {
        return false;
    }

    if(level && course.level.toLowerCase() !== level.toLowerCase()) {
        return false;
    }

    if(min !== null && course.credits < min) {
        return false;
    }

    if(max !== null && course.credits > max) {
        return false;
    }

   if (semester) {
    const semesterList = course.semester.map(s => s.toLowerCase());
    if (!semesterList.includes(semester.toLowerCase())) return false;
}
    return true;
});

if(filteredCourses.length === 0) {
    return res.status(404).json({ 
        message: 'No courses found matching the criteria' });
}   

return res.status(200).json(filteredCourses);

});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});
