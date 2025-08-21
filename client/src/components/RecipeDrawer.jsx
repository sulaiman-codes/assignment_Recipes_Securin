import React from 'react'

export default function RecipeDrawer({ recipe, onClose }) {
  if (!recipe) return null

  const nutrients = recipe.nutrients || {}

  // helper: render stars from rating
  const renderStars = (rating) => {
    if (!rating) return '—'
    const rounded = Math.round(rating)
    return '★'.repeat(rounded) + '☆'.repeat(5 - rounded)
  }

  return (
    <div className={`drawer ${recipe ? 'open' : ''}`}>
      <header>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ margin: 0 }}>{recipe.title}</h2>
            <div style={{ color: '#9fc9ff' }}>{recipe.cuisine}</div>
          </div>
          <button className="btn" onClick={onClose}>Close</button>
        </div>
      </header>

      <div style={{ padding: 16 }}>
        <div className="kv" style={{ marginBottom: 16 }}>
          <div>Description:</div>
          <div>{recipe.description || '—'}</div>

          <div>Total Time:</div>
          <div>
            {recipe.total_time ?? '—'} min
            <details style={{ marginTop: 6 }}>
              <summary>Expand</summary>
              <div>Prep: {recipe.prep_time ?? '—'} min</div>
              <div>Cook: {recipe.cook_time ?? '—'} min</div>
            </details>
          </div>

          <div>Rating:</div>
          <div className="stars">{renderStars(recipe.rating)}</div>

          <div>Serves:</div>
          <div>{recipe.serves || '—'}</div>
        </div>

        <h3>Nutrients</h3>
        <table className="table" style={{ fontSize: 14 }}>
          <tbody>
            <tr><td>Calories</td><td>{nutrients.calories || '—'}</td></tr>
            <tr><td>Carbohydrates</td><td>{nutrients.carbohydrateContent || '—'}</td></tr>
            <tr><td>Cholesterol</td><td>{nutrients.cholesterolContent || '—'}</td></tr>
            <tr><td>Fiber</td><td>{nutrients.fiberContent || '—'}</td></tr>
            <tr><td>Protein</td><td>{nutrients.proteinContent || '—'}</td></tr>
            <tr><td>Saturated Fat</td><td>{nutrients.saturatedFatContent || '—'}</td></tr>
            <tr><td>Sodium</td><td>{nutrients.sodiumContent || '—'}</td></tr>
            <tr><td>Sugar</td><td>{nutrients.sugarContent || '—'}</td></tr>
            <tr><td>Fat</td><td>{nutrients.fatContent || '—'}</td></tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
