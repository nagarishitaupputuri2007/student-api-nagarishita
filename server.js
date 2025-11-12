const express = require('express');
const fs = require('fs');
const cors = require('cors');
const { v4: uuidv4 } = require('uuid');
const app = express();

app.use(express.json());
app.use(cors());

const DATA_FILE = './data/students.json';

function getStudents() {
  try {
    const data = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(data || '[]');
  } catch (err) {
    console.error('Error reading students.json:', err);
    return [];
  }
}

function saveStudents(students) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(students, null, 2));
}

app.post('/api/students', (req, res) => {
  const { name, age, course, year, status } = req.body;

  if (!name || !course || !year) {
    return res.status(400).json({ error: 'Name, course, and year are required' });
  }

  if (isNaN(age) || age <= 0) {
    return res.status(400).json({ error: 'Age must be a positive number' });
  }

  const students = getStudents();
  const newStudent = {
    id: uuidv4(),
    name,
    age,
    course,
    year,
    status: status || 'active',
  };

  students.push(newStudent);
  saveStudents(students);

  res.status(201).json(newStudent);
});

app.get('/api/students', (req, res) => {
  try {
    const students = getStudents();
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: 'Failed to load students data' });
  }
});

app.get('/', (req, res) => {
  res.send('🎓 Student API is running successfully!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});
