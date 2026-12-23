import { cn } from '#lib/utils/cn.ts';

describe('cn', () => {
  it('joins class names', () => {
    expect(cn('a', 'b')).toBe('a b');
  });

  it('drops falsy values', () => {
    expect(cn('a', false, undefined, null, '', 'b')).toBe('a b');
  });

  it('supports conditional objects and arrays', () => {
    expect(cn('a', { b: true, c: false }, ['d', ['e']])).toBe('a b d e');
  });

  it('resolves conflicting tailwind classes in favour of the last one', () => {
    expect(cn('p-2', 'p-4')).toBe('p-4');
    expect(cn('text-sm text-red-500', 'text-lg')).toBe('text-red-500 text-lg');
  });

  it('keeps non conflicting classes', () => {
    expect(cn('px-2', 'py-4')).toBe('px-2 py-4');
  });
});
