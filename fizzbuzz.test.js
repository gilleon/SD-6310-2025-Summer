import fizzbuzz from "./fizzbuzz.js";

describe("fizzbuzz tests", () => {
  test("fizzbuzz runs", () => {
    const result = fizzbuzz();
    expect(result).toBeDefined();
  });

  test("fizzbuzz(1) returns [1]", () => {
    const result = fizzbuzz(1);
    expect(result).toEqual([1]);
  });

  test("fizzbuzz(2) returns [1, 2]", () => {
    const result = fizzbuzz(2);
    expect(result).toEqual([1, 2]);
  });

  test("fizzbuzz(3) returns [1, 2, 'Fizz']", () => {
    const result = fizzbuzz(3);
    expect(result).toEqual([1, 2, "Fizz"]);
  });

  test("fizzbuzz(5) returns [1, 2, 'Fizz', 4, 'Buzz']", () => {
    const result = fizzbuzz(5);
    expect(result).toEqual([1, 2, "Fizz", 4, "Buzz"]);
  });

  test("fizzbuzz(15) returns FizzBuzz]", () => {
    const result = fizzbuzz(15);
    expect(result).toEqual([
      1,
      2,
      "Fizz",
      4,
      "Buzz",
      "Fizz",
      7,
      8,
      "Fizz",
      "Buzz",
      11,
      "Fizz",
      13,
      14,
      "FizzBuzz",
    ]);
  });
});
