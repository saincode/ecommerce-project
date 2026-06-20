import './GoalSearchBar.css';

/**
 * GoalSearchBar
 * -------------
 * A purely informational strip that lives BELOW the CategoryBar in the
 * shop page.  It does NOT replace the existing Header search bar.
 *
 * When nothing is searched → shows helper examples.
 * When a search is active  → shows "Showing results for: …" + NLP badge.
 */

const EXAMPLES = [
  'I need shoes for running',
  'something for cooking',
  'gift for friend',
  'show me clothes for summer',
  'I want something for office',
];

export function GoalSearchBar({ searchQuery, searchMode, resolvedKeyword }) {
  const hasSearch = searchQuery && searchQuery.trim() !== '';

  return (
    <div className={`gsb-wrap ${hasSearch ? 'gsb-active' : ''}`}>
      {!hasSearch ? (
        /* ── idle state: show NLP hint examples ── */
        <div className="gsb-hint">
          <span className="gsb-hint-label">✨ Try:</span>
          <div className="gsb-examples">
            {EXAMPLES.map(ex => (
              <span key={ex} className="gsb-example-chip">
                &quot;{ex}&quot;
              </span>
            ))}
          </div>
        </div>
      ) : (
        /* ── active search: show result metadata ── */
        <div className="gsb-result-label">
          <span className="gsb-showing">Showing results for:</span>
          <span className="gsb-query-text">&quot;{searchQuery}&quot;</span>

          {searchMode === 'nlp' && (
            <span className="gsb-nlp-badge" title={`Matched keyword: ${resolvedKeyword}`}>
              🤖 Smart Search
              {resolvedKeyword && resolvedKeyword !== searchQuery && (
                <span className="gsb-resolved">
                  {' '}→ <em>{resolvedKeyword}</em>
                </span>
              )}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
