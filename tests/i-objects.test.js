import { makeStudent, describe as describeStudent, addScore, average, hasPassed } from "../js/objects";

describe("Part I: js/objects.js", () => {
    test("1. makeStudent [2]", () => {
        expect(makeStudent("Ama", 20)).toEqual({ name: "Ama", age: 20, scores: [] });
    });
    test("2. describe [2]", () => {
        expect(describeStudent({ name: "Ama", age: 20, scores: [] })).toBe("Ama is 20 years old");
    });
    test("3. addScore [2]", () => {
        const s = { name: "Ama", age: 20, scores: [] };
        addScore(s, 70);
        addScore(s, 80);
        expect(s.scores).toEqual([70, 80]);
    });
    test("4. average [2]", () => {
        expect(average({ scores: [70, 80] })).toBe(75);
        expect(average({ scores: [] })).toBe(0);
    });
    test("5. hasPassed [2]", () => {
        expect(hasPassed({ scores: [60, 50] })).toBe(true);
        expect(hasPassed({ scores: [20, 30] })).toBe(false);
        expect(hasPassed({ scores: [] })).toBe(false);
    });
});
