/** A little of everything a language has, so Shiki prepares most of its rules (`warmUpHighlighter`). Nobody sees them. */
export const samples: Record<string, string> = {
  javascript: [
    'import a from "a";',
    "// note",
    "export const f = async (x) => { if (x > 1) return `${x}`; else throw new Error('no'); };",
    'module.exports = { theme: { size: [1, "2rem"], ...a } };',
    "class A extends B { get c() { return this.#d ?? null; } }"
  ].join("\n"),
  css: String.raw`/* note */
@media (min-width: 40em) { .a > b:hover::before { color: #fff; width: calc(1rem + 2vw); --x: var(--y, 1px); } }
:root { --a: clamp(1rem, 2vw, 3rem); }`,
  graphql: String.raw`query A($b: [String] = ["c"]) { d(e: $b, limit: 1) { ...f ... on G { h } } }
fragment f on G { i @j(k: true) }`,
  html: String.raw`<!-- note -->
<a class="b" href="/">c</a>
<style>.a { color: red; }</style>
<script>const a = 1;</script>`,
  json: String.raw`{ "a": [1, true, null, "b"], "c": { "d": 1.5 } }`,
  markdown: ["# A", "", "- b **c** [d](/e) `f`", "", "> g", "", "```js", "const h = 1;", "```"].join("\n"),
  php: String.raw`<?php
// note
namespace A;
use B\C;
return ['d' => 'e', "f" => $g->h(1, true)];
class I extends J { public function k(string $l): ?array { foreach ($l as $m => $n) { echo "$m"; } return null; } }`,
  shell: String.raw`# note
A="b" npm run c --d | grep -v 'e' && cd "$F" || exit 1
if [ -f g ]; then echo $(h); fi`,
  twig: String.raw`{# note #}
{% macro a(b, c = {}) %}
{% set d = b.e|default('f')|merge({ g: 1 }) %}
{% if d is defined and d == "h" %}<a class="{{ d ? 'i' : 'j' }}" href="{{ url(b) }}">{{ d }}</a>{% endif %}
{% for k in c.all() %}{{ k.l }}{% endfor %}
{% endmacro %}
{% import "m" as n %}{{ n.a(1) }}`,
  typescript: [
    'import type { A } from "a";',
    "// note",
    "export interface B<T> extends A { c?: T[]; }",
    "export const f = async (x: number): Promise<string> => `${x as unknown}`;"
  ].join("\n"),
  yaml: String.raw`# note
a: b
c:
  - d: 1
    e: "f"
  - true`
};
