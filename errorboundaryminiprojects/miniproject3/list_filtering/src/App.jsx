import React, { useState, useMemo } from 'react';
import itemsData from './data/items.js';
import ListFilter from './components/ListFilter.jsx';

export default function App() {
  // In a real app items would come from an API; this demo uses static data.
  const [items] = useState(itemsData);

  // UI state for filtering
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [minRating, setMinRating] = useState(0);
  const [sortBy, setSortBy] = useState('relevance'); // relevance, price-asc, price-desc, rating-desc

  // Build the list of unique categories for the UI
  const categories = useMemo(() => {
    const catSet = new Set(items.map((i) => i.category));
    return ['all', ...Array.from(catSet)];
  }, [items]);

  return (
    <div className="app">
      <header>
        <h1>List Filtering — useMemo demo</h1>
        <p className="subtitle">Search, filter and sort a list. Filtered results are memoized with <code>useMemo</code>.</p>
      </header>

      <main>
        <ListFilter
          items={items}
          query={query}
          onQueryChange={setQuery}
          category={category}
          onCategoryChange={setCategory}
          categories={categories}
          minRating={minRating}
          onMinRatingChange={setMinRating}
          sortBy={sortBy}
          onSortByChange={setSortBy}
        />
      </main>

      <footer>
        <small>Tip: typing and changing filters won't recompute the filtered array unless dependencies change, thanks to useMemo.</small>
      </footer>
    </div>
  );
}
