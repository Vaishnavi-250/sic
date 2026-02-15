import { describe, it, expect } from 'vitest';
import { calculateSimpleInterest, calculateCompoundInterest, getYearlyBreakdown, formatCurrency } from './math';

describe('Financial Math Utilities', () => {

    describe('calculateSimpleInterest', () => {
        it('calculates simple interest correctly', () => {
            // P=1000, R=5, T=1 -> I=50
            expect(calculateSimpleInterest(1000, 5, 1)).toBe(50);
            // P=50000, R=7.5, T=5 -> I=18750
            expect(calculateSimpleInterest(50000, 7.5, 5)).toBe(18750);
        });
    });

    describe('calculateCompoundInterest', () => {
        it('calculates compound interest correctly', () => {
            // P=1000, R=5, T=1 -> Amount=1050, I=50
            expect(Math.round(calculateCompoundInterest(1000, 5, 1))).toBe(50);

            // P=1000, R=5, T=2 -> Amount=1102.5, I=102.5
            expect(calculateCompoundInterest(1000, 5, 2)).toBeCloseTo(102.5);
        });
    });

    describe('formatCurrency', () => {
        it('formats USD correctly', () => {
            const result = formatCurrency(1000, 'USD');
            expect(result).toContain('$');
            expect(result).toContain('1,000');
        });

        it('formats INR correctly', () => {
            // Note: Intl.NumberFormat for INR might default to '₹', let's check for the code or symbol
            const result = formatCurrency(5000, 'INR');
            // We just check it returns a string and contains digits
            expect(typeof result).toBe('string');
            expect(result).toContain('5,000');
        });

        it('formats EUR correctly', () => {
            const result = formatCurrency(2500, 'EUR');
            expect(result).toContain('€');
        });
    });
});
