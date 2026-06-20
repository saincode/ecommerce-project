/**
 * IntentAnalyzer.js
 * -----------------
 * Uses the `compromise` NLP library to classify a raw search query as
 * either an "exact" search or a "goal-based" (NLP) search, and extracts
 * the meaningful terms from natural-language sentences.
 */

import nlp from 'compromise';

// ── Patterns that signal a natural-language / goal-based query ──────────────
const INTENT_PATTERNS = [
  /^i\s+(want|need|am looking for|would like|am searching|am trying to find|love|wish)/i,
  /^(need|want|looking for|show me|find me|get me|help me find|search for)/i,
  /^(i'm|i am|im)\s+(looking for|searching for|trying to find)/i,
  /\b(something for|stuff for|items for|products for|things for|used for)\b/i,
  /^gift (for|idea)/i,
  /\b(searching|browsing)\s+for\b/i,
  /^(suggest|recommend|what.*for|can you show)/i,
];

// ── Words to strip before passing to the backend search ───────────────────
const STOP_WORDS = new Set([
  'i', 'want', 'need', 'a', 'an', 'the', 'some', 'something', 'someone',
  'looking', 'for', 'find', 'show', 'me', 'my', 'get', 'buy', 'purchase',
  'searching', 'help', 'please', 'items', 'products', 'stuff', 'things',
  'good', 'nice', 'great', 'best', 'new', 'old', 'gift', 'friend', 'im',
  'am', 'is', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has',
  'had', 'do', 'does', 'did', 'will', 'would', 'could', 'should', 'may',
  'might', 'shall', 'can', 'to', 'of', 'in', 'on', 'at', 'by', 'with',
  'about', 'from', 'into', 'through', 'during', 'before', 'after', 'above',
  'below', 'up', 'down', 'out', 'off', 'over', 'under', 'again', 'then',
  'that', 'this', 'these', 'those', 'also', 'just', 'very', 'too', 'so',
  'like', 'really', 'want', 'use', 'using', 'used', 'get', 'them', 'give',
  'any', 'each', 'few', 'more', 'most', 'other', 'such', 'no', 'nor',
  'own', 'same', 'than', 'too', 'very', 'can', 'will', 'just', 'don',
  'should', 'now', 'suggest', 'recommend', 'show', 'browsing', 'searching',
]);

/**
 * Analyse a raw user query.
 *
 * @param {string} rawQuery  - The string from the search input.
 * @returns {{
 *   mode: 'exact' | 'nlp',
 *   terms: string[],
 *   originalQuery: string,
 *   displayQuery: string
 * }}
 */
export function analyzeIntent(rawQuery) {
  const trimmed = (rawQuery || '').trim();

  if (!trimmed) {
    return { mode: 'exact', terms: [], originalQuery: '', displayQuery: '' };
  }

  // ── 1. Detect NLP mode ─────────────────────────────────────────────────
  const isNLP = INTENT_PATTERNS.some(p => p.test(trimmed));

  if (!isNLP) {
    // Short or exact query — pass straight to backend
    return {
      mode: 'exact',
      terms: [trimmed],
      originalQuery: trimmed,
      displayQuery: trimmed,
    };
  }

  // ── 2. Extract meaningful terms with compromise ─────────────────────────
  const doc = nlp(trimmed);

  // Harvest nouns + adjectives; verbs sometimes carry the category (e.g. "cooking")
  const nouns      = doc.nouns().out('array');
  const adjectives = doc.adjectives().out('array');
  const verbs      = doc.verbs().out('array');

  const rawTerms = [...nouns, ...adjectives, ...verbs];

  // Fallback: split on spaces if compromise found nothing useful
  const fallback =
    rawTerms.length === 0
      ? trimmed.split(/\s+/)
      : rawTerms;

  const terms = [...new Set(
    fallback
      .map(t => t.toLowerCase().trim().replace(/[^a-z\s]/g, ''))
      .filter(t => t.length > 2 && !STOP_WORDS.has(t)),
  )];

  return {
    mode: 'nlp',
    terms,
    originalQuery: trimmed,
    displayQuery: trimmed,
  };
}

/**
 * Quick helper: is the query NLP-style?
 * @param {string} query
 * @returns {boolean}
 */
export function isNLPQuery(query) {
  return INTENT_PATTERNS.some(p => p.test((query || '').trim()));
}
