import React, { useMemo } from 'react';

/**
 * ListFilter component:
 *  - items: array of item objects
 *  - query, onQueryChange: search text
 *  - category, onCategoryChange: selected category
 *  - categories: array of available categories
 *  - minRating, onMinRatingChange: filter by minimum rating
 *  - sortBy, onSortByChange: sorting option
 *
 * The important part: filteredItems is memoized with useMemo and only recomputes
 * when [items, query, category, minRating, sortBy] change.
 */
export default function ListFilter({
  items,
  query,
  onQueryChange,
  category,
  onCategoryChange,
  categories,
  minRating,
  onMinRatingChange,
  sortBy,
  onSortByChange,
}) {
  // Normalize query once (avoid doing in every filter loop)
  const normalizedQuery = (query || '').trim().toLowerCase();

  const filteredItems = useMemo(() => {
    // console.log('Recomputing filteredItems'); // useful during development
    let results = items;

    // Filter by category
    if (category && category !== 'all') {
      results = results.filter((it) => it.category === category);
    }

    // Filter by minimum rating
    if (minRating > 0) {
      results = results.filter((it) => Number(it.rating) >= Number(minRating));
    }

    // Search by name or description
    if (normalizedQuery.length > 0) {
      results = results.filter((it) => {
        const hay = `${it.name} ${it.description} ${it.category}`.toLowerCase();
        return hay.includes(normalizedQuery);
      });
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        results = [...results].sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        results = [...results].sort((a, b) => b.price - a.price);
        break;
      case 'rating-desc':
        results = [...results].sort((a, b) => b.rating - a.rating);
        break;
      default:
        // 'relevance' or unknown -> keep original order
        results = [...results];
    }

    return results;
  }, [items, normalizedQuery, category, minRating, sortBy]);

  return (
    <section className="list-filter">
      <div className="filters">
        <div className="filter-row">
          <label className="label">
            Search
            <input
              type="search"
              placeholder="Search by name or description"
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              aria-label="Search items"
            />
          </label>

          <label className="label">
            Category
            <select value={category} onChange={(e) => onCategoryChange(e.target.value)} aria-label="Filter by category">
              {categories.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </label>

          <label className="label">
            Min rating
            <select value={minRating} onChange={(e) => onMinRatingChange(Number(e.target.value))} aria-label="Minimum rating">
              <option value={0}>Any</option>
              <option value={3}>3+</option>
              <option value={4}>4+</option>
              <option value={4.5}>4.5+</option>
            </select>
          </label>

          <label className="label">
            Sort by
            <select value={sortBy} onChange={(e) => onSortByChange(e.target.value)} aria-label="Sort results">
              <option value="relevance">Relevance</option>
              <option value="price-asc">Price: Low → High</option>
              <option value="price-desc">Price: High → Low</option>
              <option value="rating-desc">Rating: High → Low</option>
            </select>
          </label>
        </div>
      </div>

      <div className="results">
        <div className="results-header">
          <strong>{filteredItems.length}</strong> item{filteredItems.length !== 1 ? 's' : ''} found
        </div>

        <ul className="items-list" aria-live="polite">
          {filteredItems.map((it) => (
            <li key={it.id} className="item">
              <div className="item-left">
                <div className="item-name">{it.name}</div>
                <div className="item-desc">{it.description}</div>
              </div>
              <div className="item-right">
                <div className="item-price">${it.price.toFixed(2)}</div>
                <div className="item-rating">★ {it.rating}</div>
              </div>
            </li>
          ))}
          {filteredItems.length === 0 && <li className="no-results">No items match your filters.</li>}
        </ul>
      </div>
    </section>
  );
}
