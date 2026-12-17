import { sum, countEvens, biggest, doubleAll, reverseList } from "../js/arrays";

describe("Part H: js/arrays.js", () => {
    test("1. sum [2]", () => { expect(sum([1, 2, 3])).toBe(6); expect(sum([])).toBe(0); });
    test("2. countEvens [2]", () => { expect(countEvens([1, 2, 4, 5])).toBe(2); expect(countEvens([1, 3])).toBe(0); });
    test("3. biggest [2]", () => { expect(biggest([3, 9, 4])).toBe(9); expect(biggest([-5, -2, -9])).toBe(-2); });
    test("4. doubleAll gives a new list [2]", () => {
        const a = [1, 2, 3];
        expect(doubleAll(a)).toEqual([2, 4, 6]);
        expect(a).toEqual([1, 2, 3]);
    });
    test("5. reverseList gives a new list [2]", () => {
        const a = [1, 2, 3];
        expect(reverseList(a)).toEqual([3, 2, 1]);
        expect(a).toEqual([1, 2, 3]);
    });
});
