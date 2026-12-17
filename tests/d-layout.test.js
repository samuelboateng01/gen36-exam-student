/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/layout.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part D: layout.html (Tailwind)", () => {
    test("1. the nav classes [2]", () => {
        expect(has(doc.querySelector("nav"), "flex", "justify-between", "items-center", "bg-gray-900", "text-white", "p-4")).toBe(true);
    });
    test("2. the main classes [2]", () => {
        expect(has(doc.querySelector("main"), "max-w-4xl", "mx-auto", "p-6")).toBe(true);
    });
    test("3. the cards box is a grid, one column then three from md [2]", () => {
        expect(has(doc.querySelector("#cards"), "grid", "grid-cols-1", "gap-4", "md:grid-cols-3")).toBe(true);
    });
    test("4. all three cards are styled [2]", () => {
        const cards = doc.querySelectorAll("#cards > div");
        expect(cards.length).toBe(3);
        cards.forEach((c) => expect(has(c, "bg-white", "rounded-lg", "shadow", "p-4")).toBe(true));
    });
    test("5. the footer classes [2]", () => {
        expect(has(doc.querySelector("footer"), "text-center", "text-sm", "text-gray-500", "py-4")).toBe(true);
    });
});
