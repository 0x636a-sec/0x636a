import assert from 'node:assert/strict';

// Decode HTML attribute entities emitted for URLs and IDs.
export function decodeAttribute(value) {
  return value.replace(/&(?:amp|quot|apos|lt|gt|#\d+|#x[\da-f]+);/gi, entity => {
    const name=entity.slice(1,-1).toLowerCase();
    if (name.startsWith('#x')) return String.fromCodePoint(parseInt(name.slice(2),16));
    if (name.startsWith('#')) return String.fromCodePoint(Number(name.slice(1)));
    return {amp:'&',quot:'"',apos:"'",lt:'<',gt:'>'}[name];
  });
}

export function hasFragment(html, hash) {
  if (!hash || hash==='#') return true;
  const id=decodeURIComponent(hash.slice(1));
  return [...html.matchAll(/\b(?:id|name)=(?:"([^"]*)"|'([^']*)')/gi)]
    .some(match => decodeAttribute(match[1]??match[2])===id);
}

export function verifyRedirect(html, expected, targetHtml) {
  const refresh=[...html.matchAll(/<meta\b[^>]*>/gi)].find(match=>/http-equiv="refresh"/i.test(match[0]));
  const actual=refresh?.[0].match(/\bcontent="\s*0;\s*url=([^"]+)"/i)?.[1];
  assert.equal(actual && decodeAttribute(actual),expected,'Invalid redirect destination: '+expected);
  const hash=new URL(expected,'https://example.invalid').hash;
  assert(hasFragment(targetHtml,hash),'Missing redirect fragment: '+expected);
}
