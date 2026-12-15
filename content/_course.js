const course = require('./course-data.cjs');
module.exports = course;
if (require.main === module) {
  for (const l of course.lessons) console.log(l.id.padEnd(12), l.file);
  console.log(course.lessons.length, 'bài');
}
