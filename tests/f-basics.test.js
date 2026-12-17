import { add, isEven, fullName, areaOfRectangle, celsiusToFahrenheit } from "../js/basics";

describe("Part F: js/basics.js", () => {
    test("1. add [2]", () => { expect(add(2, 3)).toBe(5); expect(add(-1, 1)).toBe(0); });
    test("2. isEven [2]", () => { expect(isEven(4)).toBe(true); expect(isEven(7)).toBe(false); expect(isEven(0)).toBe(true); });
    test("3. fullName [2]", () => { expect(fullName("Ama", "Mensah")).toBe("Ama Mensah"); });
    test("4. areaOfRectangle [2]", () => { expect(areaOfRectangle(3, 4)).toBe(12); expect(areaOfRectangle(5, 0)).toBe(0); });
    test("5. celsiusToFahrenheit [2]", () => { expect(celsiusToFahrenheit(100)).toBe(212); expect(celsiusToFahrenheit(0)).toBe(32); });
});
