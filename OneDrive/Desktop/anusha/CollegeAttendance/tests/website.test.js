
const fs = require('fs');
const path = require('path');

const projectFolder = path.join(__dirname, '..', 'CollegeAttendance');

describe('College Attendance Website Tests', () => {

  const files = [
    'index.html',
    'about.html',
    'attendance.html',
    'contact.html',
    'style.css',
    'script.js'
  ];

  test.each(files)('%s should exist', (file) => {
    const filePath = path.join(projectFolder, file);
    expect(fs.existsSync(filePath)).toBe(true);
  });

});
