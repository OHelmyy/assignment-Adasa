import React from "react";

export default function BlogToolbar({
  search,
  category,
  setSearch,
  setCategory,
  categories,
}) {
  return (
    <>
      <div>BlogToolbar</div>
      <input
        type="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="ابحث في المقالات..."
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)}>
        <option value="all">جميع المقالات</option>
        {categories.map((cat) => (
          <option value={cat.name} key={cat.name}>
            {cat.name}
          </option>
        ))}
      </select>
    </>
  );
}
