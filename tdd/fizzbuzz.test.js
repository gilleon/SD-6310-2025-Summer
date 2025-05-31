import fizzbuzz from './fizzbuzz.js'

describe('FizzBuzz', () => {
    test('fizzbuzz 1', () => {
        expect(fizzbuzz(1)).toStrictEqual([1]);
    })

    test('fizzbuzz 2', () => {
        expect(fizzbuzz(2)).toStrictEqual([1, 2]);
    })

    test('fizzbuzz 3', () => {
        expect(fizzbuzz(3)).toStrictEqual([1, 2, 'fizz']);
    })

    test('fizzbuzz 4', () => {
        expect(fizzbuzz(4)).toStrictEqual([1, 2, 'fizz', 4]);
    })

    test('fizzbuzz 5', () => {
        expect(fizzbuzz(5)).toStrictEqual([1, 2, 'fizz', 4, 'buzz']);
    })

    test('fizzbuzz 6', () => {
        expect(fizzbuzz(6)).toStrictEqual([1, 2, 'fizz', 4, 'buzz', 'fizz']);
    })

    test('fizzbuzz 0', () => {
        expect(fizzbuzz(0)).toStrictEqual([]);
    })

    test('fizzbuzz 15', () => {
        expect(fizzbuzz(15)).toStrictEqual(
            [1, 2, 'fizz', 4, 'buzz', 'fizz', 7, 8, 'fizz', 'buzz', 11, 'fizz', 13, 14, 'fizzbuzz']
        );
    })  
})