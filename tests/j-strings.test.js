import { capitalize, countVowels, isPalindrome, initials, repeatWord } from "../js/strings";

describe("Part J: js/strings.js", () => {
    test("1. capitalize [2]", () => { expect(capitalize("ama")).toBe("Ama"); expect(capitalize("kofi mensah")).toBe("Kofi mensah"); });
    test("2. countVowels [2]", () => { expect(countVowels("Hello")).toBe(2); expect(countVowels("AEIOU")).toBe(5); expect(countVowels("xyz")).toBe(0); });
    test("3. isPalindrome [2]", () => { expect(isPalindrome("level")).toBe(true); expect(isPalindrome("Level")).toBe(true); expect(isPalindrome("hello")).toBe(false); });
    test("4. initials [2]", () => { expect(initials("Ama Kofi Mensah")).toBe("AKM"); expect(initials("ama mensah")).toBe("AM"); });
    test("5. repeatWord [2]", () => { expect(repeatWord("go", 3)).toBe("go-go-go"); expect(repeatWord("hi", 1)).toBe("hi"); });
});
