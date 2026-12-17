function makeStudent(name, age) {
  return { name: name, age: age, scores: [] };
}

function describe(student) {
  return student.name + " is " + student.age + " years old";
}

function addScore(student, score) {
  student.scores.push(score);
}

function average(student) {
  if (student.scores.length === 0) {
    return 0;
  }
  let total = 0;
  for (let i = 0; i < student.scores.length; i++) {
    total = total + student.scores[i];
  }
  return total / student.scores.length;
}

function hasPassed(student) {
  return average(student) >= 50;
}

export { makeStudent, describe, addScore, average, hasPassed };