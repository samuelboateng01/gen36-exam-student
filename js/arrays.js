function sum(list) {
  let total = 0;
  for (let i = 0; i < list.length; i++) {
    total = total + list[i];
  }
  return total;
}

function countEvens(list) {
  let count = 0;
  for (let i = 0; i < list.length; i++) {
    if (list[i] % 2 === 0) {
      count = count + 1;
    }
  }
  return count;
}

function biggest(list) {
  let max = list[0];
  for (let i = 1; i < list.length; i++) {
    if (list[i] > max) {
      max = list[i];
    }
  }
  return max;
}

function doubleAll(list) {
  const result = [];
  for (let i = 0; i < list.length; i++) {
    result.push(list[i] * 2);
  }
  return result;
}

function reverseList(list) {
  const result = [];
  for (let i = list.length - 1; i >= 0; i--) {
    result.push(list[i]);
  }
  return result;
}

export { sum, countEvens, biggest, doubleAll, reverseList };