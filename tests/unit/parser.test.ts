import { describe, expect, it } from 'vitest';
import { parseNodes } from '../../src/content/parser';

describe('parser', () => {
  it('lê nó completo', () => {
    const [n] = parseNodes(
      `@node a\n@act 2\n@illustration ill_01 half-top\n\nUm texto com {o|a}.\n\n@combat RATO per=6 vig=5 dmg=1 win=[[b]] flee=[[c]]\n@test luck pass=[[b]] fail=[[c]]\n@roll 1d6 1-2=[[b]] 3-6=[[c]]\n? Seguir -> [[b]] {requires: item:faca} {effects: agua -1}\n`,
      't',
    );
    expect(n!.id).toBe('a');
    expect(n!.act).toBe(2);
    expect(n!.illustration?.placement).toBe('half-top');
    expect(n!.actions.map((a) => a.kind)).toEqual(['combat', 'test', 'roll', 'choice']);
  });
  it('erro com arquivo e linha', () => {
    expect(() => parseNodes(`@node a\n? quebrado\n`, 'f.md')).toThrow(/f\.md:2/);
  });
});
