import { CompactNumberPipe } from './compact-number-pipe';

describe('CompactNumberPipe', () => {
  const pipe = new CompactNumberPipe();

  it('writes 9800 as 9.8K', () => {
    expect(pipe.transform(9800)).toBe('9.8K');
  });

  it('writes 5,700,000 as "5.7 million" with the long parameter', () => {
    expect(pipe.transform(5_700_000, 'long')).toBe('5.7 million');
  });

  it('leaves small numbers alone', () => {
    expect(pipe.transform(42)).toBe('42');
  });

  it('returns an empty string for null', () => {
    expect(pipe.transform(null)).toBe('');
  });
});
