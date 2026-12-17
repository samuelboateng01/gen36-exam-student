/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/courses.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part C: courses.html", () => {
    test("1. a section with an h2 and a table [2]", () => {
        expect(doc.querySelector("section#courses h2").textContent).toMatch(/our courses/i);
        expect(doc.querySelector("section#courses table")).not.toBeNull();
    });
    test("2. the table head has three th [2]", () => {
        const th = doc.querySelectorAll("table thead tr th");
        expect(th.length).toBe(3);
        const words = Array.from(th).map((x) => x.textContent.trim().toLowerCase());
        expect(words).toEqual(["course", "weeks", "level"]);
    });
    test("3. the table body has three rows of three td [2]", () => {
        const rows = doc.querySelectorAll("table tbody tr");
        expect(rows.length).toBeGreaterThanOrEqual(3);
        rows.forEach((r) => expect(r.querySelectorAll("td").length).toBe(3));
    });
    test("4. an ordered list with three steps [2]", () => {
        expect(doc.querySelectorAll("ol > li").length).toBeGreaterThanOrEqual(3);
    });
    test("5. a link that opens in a new tab [2]", () => {
        const a = doc.querySelector('a[href="https://codetrain.africa"]');
        expect(a).not.toBeNull();
        expect(a.getAttribute("target")).toBe("_blank");
    });
});
