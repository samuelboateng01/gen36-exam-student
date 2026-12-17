# Gen 36 Exam: Finish the pages and functions

Hello, coder! 👋 This folder has web pages (`pages/`) and JavaScript files (`js/`). Some of them are plain or empty. Your job is to finish them so they work the way this page describes.

**Time:** the written part is on paper (about 15 minutes). This coding part is about 45 minutes. Partly working code still earns marks.

## How to start

1. Open this folder in VS Code.
2. In a terminal in this folder, run `npm install` (only once).
3. Run `npm test`. Lots of red is normal at the start!
4. Open a file listed below, write your code, run the tests again, and watch the red turn green. 🎉
5. Save your work often. Hand in the whole folder when you are told to.

To test one area at a time: `npm run test:html`, `npm run test:tailwind`, `npm run test:js`.

**Please do not edit the `tests/` folder.** The tests are the judge. You do not need the internet to run them.

Where things are: `pages/` has the HTML pages, `js/` has the JavaScript files.

## How to read this page

Each part says **Problem** (what is wrong or missing now) and **Should be** (what it must do or look like when you are finished). The marks are in brackets.

## Part A: the home page (`pages/index.html`) · 10 marks

- **Problem:** The page is built only from plain `<div>`s and has no picture, so the computer cannot tell what each part is.
- **Should be:**
  - Add the viewport tag inside `<head>`: `<meta name="viewport" content="width=device-width, initial-scale=1.0">`. (2 marks)
  - Change the top `<div>` into a `<header>`. Put the three links inside a `<nav>`, in a `<ul>`, with one `<li>` for each link. (2 marks)
  - Change the middle `<div>` into `<main>`. The words `Fresh bread every morning` become an `<h1>` and the sentence under it becomes a `<p>`. (2 marks)
  - Change the last `<div>` into a `<footer>`. (2 marks)
  - Inside `<main>`, add a picture: `<img>` with `src="bread.jpg"` and some words in `alt`. (2 marks)

## Part B: the contact form (`pages/contact.html`) · 10 marks

- **Problem:** The page has a form, but it is empty. Nobody can type a message.
- **Should be:**
  - The `<form>` has `action="/contact"` and `method="post"`. (2 marks)
  - Add a name box: a `<label for="name">` and an `<input>` with `id="name"`, `type="text"` and `required`. (2 marks)
  - Add an email box: a `<label for="email">` and an `<input>` with `id="email"`, `type="email"` and `required`. (2 marks)
  - Add a message box: a `<label for="message">` and a `<textarea>` with `id="message"`. (2 marks)
  - Add a list `<select id="topic">` with at least three `<option>` choices, and a button `<button type="submit">` that says `Send`. (2 marks)

## Part C: the courses page (`pages/courses.html`) · 10 marks

- **Problem:** The page only has a heading. There is no table, no list and no link.
- **Should be:**
  - Make a `<section id="courses">`. Inside it put an `<h2>` that says `Our courses` and a `<table>`. (2 marks)
  - The table has a `<thead>` with one row of three `<th>` headings: `Course`, `Weeks`, `Level`. (2 marks)
  - The table has a `<tbody>` with at least three rows. Each row has three `<td>` cells (for example HTML, 4, Beginner). (2 marks)
  - Add an ordered list `<ol>` with at least three `<li>` steps for joining (for example: Fill the form, Pay the fee, Start class). (2 marks)
  - Add a link to `https://codetrain.africa` that opens in a new tab: `target="_blank"`. (2 marks)

## Part D: Tailwind page layout (`pages/layout.html`) · 10 marks

- **Problem:** The page has all its parts but no Tailwind classes, so everything is stacked and plain.
- **Should be:**
  - The `<nav>` gets: `flex justify-between items-center bg-gray-900 text-white p-4`. (2 marks)
  - The `<main>` gets: `max-w-4xl mx-auto p-6`. (2 marks)
  - The `<div id="cards">` gets: `grid grid-cols-1 gap-4 md:grid-cols-3`. (One column on a phone, three columns from `md` up.) (2 marks)
  - Each of the three card `<div>`s inside `#cards` gets: `bg-white rounded-lg shadow p-4`. (2 marks)
  - The `<footer>` gets: `text-center text-sm text-gray-500 py-4`. (2 marks)

## Part E: Tailwind small parts (`pages/components.html`) · 10 marks

- **Problem:** The small parts (heading, button, badge, input and picture circle) have no style.
- **Should be:**
  - The `<h1>` gets: `text-3xl font-bold text-indigo-700`. (2 marks)
  - The `<button>` gets: `bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700`. (2 marks)
  - The `<span id="badge">` gets: `bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full`. (2 marks)
  - The `<input>` gets: `border border-gray-300 rounded px-3 py-2 w-full focus:ring-2`. (2 marks)
  - The `<div id="avatar">` is a grey circle: `w-16 h-16 rounded-full bg-gray-300`. (2 marks)

## Part F: JavaScript: numbers and functions (`js/basics.js`) · 10 marks

- **Problem:** The five little functions are empty, so they give back nothing.
- **Should be:**
  - `add(a, b)` gives back the two numbers added: `add(2, 3)` gives `5`. (2 marks)
  - `isEven(n)` gives `true` for 4 and `false` for 7. (Hint: use `%`.) (2 marks)
  - `fullName(first, last)` joins the names with a space: `fullName("Ama", "Mensah")` gives `"Ama Mensah"`. (2 marks)
  - `areaOfRectangle(width, height)` gives width times height. (2 marks)
  - `celsiusToFahrenheit(c)` gives `c * 9 / 5 + 32`. For example `100` gives `212`. (2 marks)

## Part G: JavaScript: if and else (`js/conditions.js`) · 10 marks

- **Problem:** The five functions are empty. They need to make choices with `if` and `else`.
- **Should be:**
  - `grade(score)`: 70 or more gives `"A"`, 60 or more gives `"B"`, 50 or more gives `"C"`, anything lower gives `"F"`. (2 marks)
  - `ageGroup(age)`: under 13 gives `"child"`, under 20 gives `"teen"`, otherwise `"adult"`. (2 marks)
  - `sign(n)`: gives `"positive"`, `"negative"` or `"zero"`. (2 marks)
  - `discount(total)`: when the total is more than 100, take 10 percent off (`total * 0.9`). Otherwise give back the total as it is. (2 marks)
  - `canEnter(age, hasTicket)` gives `true` only when the age is 18 or more **and** `hasTicket` is `true`. (2 marks)

## Part H: JavaScript: lists and loops (`js/arrays.js`) · 10 marks

- **Problem:** The five functions are empty. They need to look at every item in a list.
- **Should be:**
  - `sum(list)` adds up all the numbers: `[1, 2, 3]` gives `6`. An empty list gives `0`. (2 marks)
  - `countEvens(list)` counts how many even numbers are in the list: `[1, 2, 4, 5]` gives `2`. (2 marks)
  - `biggest(list)` gives the biggest number: `[3, 9, 4]` gives `9`. (2 marks)
  - `doubleAll(list)` gives a NEW list with every number times 2: `[1, 2, 3]` gives `[2, 4, 6]`. (2 marks)
  - `reverseList(list)` gives a NEW list in the opposite order. The first list must not change. (2 marks)

## Part I: JavaScript: objects (`js/objects.js`) · 10 marks

- **Problem:** The five functions are empty. They work with a student object like `{ name: "Ama", age: 20, scores: [70, 80] }`.
- **Should be:**
  - `makeStudent(name, age)` gives back an object with `name`, `age` and an empty list `scores`. (2 marks)
  - `describe(student)` gives a sentence like `"Ama is 20 years old"`. (2 marks)
  - `addScore(student, score)` adds the score to the student's `scores` list. (2 marks)
  - `average(student)` gives the average of the scores. A student with no scores gives `0`. (2 marks)
  - `hasPassed(student)` gives `true` when the average is 50 or more. (Use your `average` function.) (2 marks)

## Part J: JavaScript: words (`js/strings.js`) · 10 marks

- **Problem:** The five functions are empty. They work with words (strings).
- **Should be:**
  - `capitalize(word)` makes the first letter big: `"ama"` gives `"Ama"`. (2 marks)
  - `countVowels(text)` counts the letters a, e, i, o, u (big or small): `"Hello"` gives `2`. (2 marks)
  - `isPalindrome(word)` is `true` when the word reads the same backwards: `"level"` is `true`, `"hello"` is `false`. Ignore big and small letters. (2 marks)
  - `initials(name)` gives the first letters of each word, in big letters: `"Ama Kofi Mensah"` gives `"AKM"`. (2 marks)
  - `repeatWord(word, times)` repeats the word with a `-` between: `repeatWord("go", 3)` gives `"go-go-go"`. (2 marks)
