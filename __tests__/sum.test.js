import  sum  from '../sum.js';

describe("Sum Function", () => {
    test('adds 1 + 2 to equal 3', () => {
        const value = sum(1,2)
        expect(value).toBe(3);
    });

    test('adds 2 + 2 to equal 4', () => {
        const value = sum(2,2)
        expect(value).toBe(4);
    })

    test('adds 2 + 3 to equal 4', () => {
        const value = sum(2,3)
        expect(value).toBe(5);
    })

    test('adds two strings', () => {    
        const value = sum('2','3')
        expect(value).toBe(5);
    })

})