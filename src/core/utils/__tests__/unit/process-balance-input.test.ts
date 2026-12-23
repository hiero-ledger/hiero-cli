import { ValidationError } from '@/core/errors';
import { processBalanceInput } from '@/core/utils/process-balance-input';

describe('processBalanceInput', () => {
  it('converts display units and raw units correctly', () => {
    expect(processBalanceInput('1.5', 8)).toBe(150000000n);
    expect(processBalanceInput('100t', 8)).toBe(100n);
  });

  it('throws ValidationError for non-integer decimals', () => {
    expect(() => processBalanceInput('1.5', 2.5)).toThrow(ValidationError);
    expect(() => processBalanceInput('1', Number.NaN)).toThrow(ValidationError);
    expect(() => processBalanceInput('1', Number.POSITIVE_INFINITY)).toThrow(
      ValidationError,
    );
  });

  it('throws ValidationError for negative decimals', () => {
    expect(() => processBalanceInput('1', -1)).toThrow(ValidationError);
  });
});
