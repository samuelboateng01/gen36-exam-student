/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/index.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part A: index.html", () => {
    test("1. the viewport tag is in the head [2]", () => {
        const m = doc.querySelector('head meta[name="viewport"]');
        expect(m).not.toBeNull();
        expect(m.getAttribute("content")).toMatch(/width=device-width/);
    });
    test("2. header with a nav, a ul and three li links [2]", () => {
        expect(doc.querySelector("header")).not.toBeNull();
        const items = doc.querySelectorAll("header nav ul li a");
        expect(items.length).toBeGreaterThanOrEqual(3);
    });
    test("3. main has an h1 and a p [2]", () => {
        expect(doc.querySelector("main h1").textContent).toMatch(/fresh bread/i);
        expect(doc.querySelector("main p")).not.toBeNull();
    });
    test("4. a footer [2]", () => {
        const f = doc.querySelector("footer");
        expect(f).not.toBeNull();
        expect(f.textContent).toMatch(/made in accra/i);
    });
    test("5. a picture with src and alt inside main [2]", () => {
        const i = doc.querySelector('main img[src="bread.jpg"]');
        expect(i).not.toBeNull();
        expect((i.getAttribute("alt") || "").trim().length).toBeGreaterThan(2);
    });
});
