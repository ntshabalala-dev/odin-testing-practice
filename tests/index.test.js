import { analyze } from "../analyze";
import caesar from "../caesar";
import calc from "../calculator";
import { reverse } from "../reverse";

describe("reverse", () => {
	// Positive test cases
	it("Reverse a string", () => {
		expect(reverse("hello")).toBe("olleh");
	});

	it("Multi word string", () => {
		expect(reverse("Hello World")).toBe("dlroW olleH");
	});

	it("Single character", () => {
		expect("a").toBe("a");
	});

	it("Mixed case word", () => {
		expect(reverse("JavaScript")).toBe("tpircSavaJ");
	});

	it("Alphanumeric string", () => {
		expect(reverse("123JohnDoe")).toBe("eoDnhoJ321");
	});

	it("Punctuation & symbols string", () => {
		expect(reverse("123@JohnDoe!")).toBe("!eoDnhoJ@321");
	});

	// Exceptions
	it("Throws error if not string", () => {
		expect(() => reverse(undefined)).toThrow(TypeError);

		expect(() => reverse(null)).toThrow(TypeError);
	});
});

describe("calculator", () => {
	// positive test cases
	it("Add two numbers", () => {
		expect(calc.add(2, 3)).toBe(5);
	});
	it("Subtract two numbers", () => {
		expect(calc.subtract(6, 3)).toBe(3);
	});
	it("Multiply two numbers", () => {
		expect(calc.multiply(2, 3)).toBe(6);
	});
	it("Divide two numbers", () => {
		expect(calc.divide(10, 5)).toBe(2);
	});

	// Floating point numbers
	it("Add two float numbers", () => {
		expect(calc.add(0.1, 0.2)).toBe(0.3);
	});
	it("Subtract two float numbers", () => {
		expect(calc.subtract(0.3, 0.1)).toBe(0.2);
	});

	it("Multiply two float numbers", () => {
		expect(calc.multiply(2.5, 3.3)).toBe(8.25);
	});

	it("Divide two float numbers", () => {
		expect(calc.divide(2.5, 3, 3)).toBe(0.8);
	});

	// Errors
	it("Cannot divide by zero", () => {
		expect(() => calc.divide(10, 0)).toThrow("Cannot divide by zero");
	});
});

describe("Caesar Shift Cipher", () => {
	it("No key remains unchanged", () => {
		expect(caesar("hello")).toBe("hello");
	});

	it("Negative key", () => {
		expect(caesar("hello", -3)).toBe("ebiil");
	});

	it("All lowercase, shift 3", () => {
		expect(caesar("hello", 3)).toBe("khoor");
	});

	it("All uppercase, shift 3", () => {
		expect(caesar("HELLO", 3)).toBe("KHOOR");
	});

	it("Wrapping test", () => {
		expect(caesar("xyz", 3)).toBe("abc");
	});

	it("Wrapping test, uppercase mixed in", () => {
		expect(caesar("xYz", 3)).toBe("aBc");
	});

	it("Wrapping alphanumerical test", () => {
		expect(caesar("xYz12", 3)).toBe("aBc12");
	});

	it("Punctuation test", () => {
		expect(caesar("hello!", 3)).toBe("khoor!");
	});

	it("Sentence test", () => {
		expect(caesar("Hello Sarah!", 3)).toBe("Khoor Vdudk!");
	});

	it("invalid string", () => {
		expect(() => caesar(33, 3)).toThrow(TypeError);
	});

	it("invalid key", () => {
		expect(() => caesar("Test", "3")).toThrow(TypeError);
	});

	it("Float key", () => {
		expect(caesar("Hello Sarah!", 3.6)).toBe("Khoor Vdudk!");
	});

	it("Negative Float key", () => {
		expect(caesar("Hello Sarah!", -3.6)).toBe("Ebiil Pxoxe!");
	});
});

describe("Analyze function", () => {
	it("Standard mixed array", () => {
		expect(analyze([1, 8, 3, 4, 2, 6])).toEqual({
			average: 4,
			min: 1,
			max: 8,
			length: 6,
		});
	});

	it("Single-element array", () => {
		expect(analyze([42])).toEqual({
			average: 42,
			min: 42,
			max: 42,
			length: 1,
		});
	});

	it("Negative numbers and zero", () => {
		expect(analyze([-10, 0, 5, -5])).toEqual({
			average: -2.5,
			min: -10,
			max: 5,
			length: 4,
		});
	});

	it("Floating-point / non-integer average", () => {
		expect(analyze([1, 2, 2])).toEqual({
			average: 1.6666666666666667,
			min: 1,
			max: 2,
			length: 3,
		});
	});

	it("Duplicate values / all identical elements", () => {
		expect(analyze([7, 7, 7, 7])).toEqual({
			average: 7,
			min: 7,
			max: 7,
			length: 4,
		});
	});

	it("Unsorted and descending arrays", () => {
		expect(analyze([100, 25, 5, 50])).toEqual({
			average: 45,
			min: 5,
			max: 100,
			length: 4,
		});
	});

	it("Non-number elements or empty/non-array input", () => {
		expect(() => analyze(["7", 7, 7, 7])).toThrow(TypeError);
	});

	it("Analyze empty set of numbers", () => {
		expect(analyze([])).toEqual({});
	});
});
