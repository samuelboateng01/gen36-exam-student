/** @jest-environment jsdom */
const fs = require("fs");
const path = require("path");

const html = fs.readFileSync(path.join(__dirname, "../pages/contact.html"), "utf8");
const doc = new DOMParser().parseFromString(html, "text/html");
const has = (el, ...names) => !!el && names.every((n) => el.classList.contains(n));

describe("Part B: contact.html", () => {
    test("1. the form has action and method [2]", () => {
        const f = doc.querySelector("form");
        expect(f).not.toBeNull();
        expect(f.getAttribute("action")).toBe("/contact");
        expect((f.getAttribute("method") || "").toLowerCase()).toBe("post");
    });
    test("2. a name box with a label [2]", () => {
        const i = doc.querySelector("form input#name");
        expect(i).not.toBeNull();
        expect(i.type).toBe("text");
        expect(i.hasAttribute("required")).toBe(true);
        expect(doc.querySelector('label[for="name"]')).not.toBeNull();
    });
    test("3. an email box with a label [2]", () => {
        const i = doc.querySelector("form input#email");
        expect(i).not.toBeNull();
        expect(i.type).toBe("email");
        expect(i.hasAttribute("required")).toBe(true);
        expect(doc.querySelector('label[for="email"]')).not.toBeNull();
    });
    test("4. a message box (textarea) with a label [2]", () => {
        expect(doc.querySelector("form textarea#message")).not.toBeNull();
        expect(doc.querySelector('label[for="message"]')).not.toBeNull();
    });
    test("5. a topic list with three options and a Send button [2]", () => {
        const s = doc.querySelector("form select#topic");
        expect(s).not.toBeNull();
        expect(s.querySelectorAll("option").length).toBeGreaterThanOrEqual(3);
        const b = doc.querySelector('form button[type="submit"]');
        expect(b).not.toBeNull();
        expect(b.textContent).toMatch(/send/i);
    });
});
