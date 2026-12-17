import { grade, ageGroup, sign, discount, canEnter } from "../js/conditions";

describe("Part G: js/conditions.js", () => {
    test("1. grade [2]", () => {
        expect([grade(90), grade(70), grade(69), grade(60), grade(55), grade(50), grade(49), grade(0)]).toEqual(["A", "A", "B", "B", "C", "C", "F", "F"]);
    });
    test("2. ageGroup [2]", () => {
        expect([ageGroup(5), ageGroup(12), ageGroup(13), ageGroup(19), ageGroup(20), ageGroup(60)]).toEqual(["child", "child", "teen", "teen", "adult", "adult"]);
    });
    test("3. sign [2]", () => {
        expect([sign(5), sign(-2), sign(0)]).toEqual(["positive", "negative", "zero"]);
    });
    test("4. discount [2]", () => {
        expect(discount(200)).toBeCloseTo(180);
        expect(discount(100)).toBe(100);
        expect(discount(50)).toBe(50);
    });
    test("5. canEnter [2]", () => {
        expect(canEnter(20, true)).toBe(true);
        expect(canEnter(20, false)).toBe(false);
        expect(canEnter(17, true)).toBe(false);
        expect(canEnter(18, true)).toBe(true);
    });
});
