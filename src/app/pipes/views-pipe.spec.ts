import { ViewsPipe } from './views-pipe';

// =========================================================
// UNIT TESTING, lesson 1: a PIPE is a plain class, so testing it is just
// "call transform() and check the answer". No browser, no Angular setup.
//   describe(...)  a group of tests
//   it(...)        one test: "it should ..."
//   expect(x).toBe(y)   the check. If it is false, the test FAILS (red).
// Run all tests with:  npm test
// =========================================================
describe('ViewsPipe', () => {
  const pipe = new ViewsPipe();

  it('turns "1.2M" into 1,200,000', () => {
    expect(pipe.transform('1.2M')).toBe(1_200_000);
  });

  it('turns "845K" into 845,000', () => {
    expect(pipe.transform('845K')).toBe(845_000);
  });

  it('keeps a plain number', () => {
    expect(pipe.transform('42')).toBe(42);
  });

  it('gives 0 for empty or bad values', () => {
    expect(pipe.transform('')).toBe(0);
    expect(pipe.transform(null)).toBe(0);
    expect(pipe.transform('lots')).toBe(0);
  });
});
