function grade(score) {
  if (score >= 70) {
    return "A";
  } else if (score >= 60) {
    return "B";
  } else if (score >= 50) {
    return "C";
  } else {
    return "F";
  }
}

function ageGroup(age) {
  if (age < 13) {
    return "child";
  } else if (age < 20) {
    return "teen";
  } else {
    return "adult";
  }
}

function sign(n) {
  if (n > 0) {
    return "positive";
  } else if (n < 0) {
    return "negative";
  } else {
    return "zero";
  }
}

function discount(total) {
  if (total > 100) {
    return total * 0.9;
  } else {
    return total;
  }
}

function canEnter(age, hasTicket) {
  if (age >= 18 && hasTicket === true) {
    return true;
  } else {
    return false;
  }
}

export { grade, ageGroup, sign, discount, canEnter };