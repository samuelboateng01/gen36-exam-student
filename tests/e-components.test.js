/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/components.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part E: components.html (Tailwind)", () => {
    test("1. the heading classes [2]", () => {
        expect(has(doc.querySelector("h1"), "text-3xl", "font-bold", "text-indigo-700")).toBe(true);
    });
    test("2. the button classes [2]", () => {
        expect(has(doc.querySelector("button"), "bg-indigo-600", "text-white", "px-4", "py-2", "rounded", "hover:bg-indigo-700")).toBe(true);
    });
    test("3. the badge classes [2]", () => {
        expect(has(doc.querySelector("#badge"), "bg-green-100", "text-green-800", "text-xs", "px-2", "py-1", "rounded-full")).toBe(true);
    });
    test("4. the input classes [2]", () => {
        expect(has(doc.querySelector("input"), "border", "border-gray-300", "rounded", "px-3", "py-2", "w-full", "focus:ring-2")).toBe(true);
    });
    test("5. the avatar circle [2]", () => {
        expect(has(doc.querySelector("#avatar"), "w-16", "h-16", "rounded-full", "bg-gray-300")).toBe(true);
    });
});
