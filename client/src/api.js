// Fetch paginated recipes (sorted by rating DESC)
export async function fetchRecipes(page = 1, limit = 15) {
  const res = await fetch(`/api/recipes?page=${page}&limit=${limit}`)
  if (!res.ok) throw new Error('Failed to fetch recipes')
  return res.json()
}

// Search recipes with filters
// Params can include: title, cuisine, rating, total_time, calories
export async function searchRecipes(params = {}) {
  const qs = new URLSearchParams(params)
  const res = await fetch(`/api/recipes/search?${qs.toString()}`)
  if (!res.ok) throw new Error('Failed to search recipes')
  return res.json()
}
