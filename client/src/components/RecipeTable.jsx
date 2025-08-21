import React from 'react'

export default function RecipeTable({ rows, onRowClick }) {
  return (
    <table className="table">
      <thead>
        <tr>
          <th>Title</th>
          <th>Cuisine</th>
          <th>Rating</th>
          <th>Total Time</th>
          <th>Serves</th>
        </tr>
      </thead>
      <tbody>
        {rows.map(r => (
          <tr
            key={r.id}
            style={{ cursor: 'pointer' }}
            onClick={() => onRowClick(r)}
          >
            <td
              title={r.title}
              style={{
                maxWidth: 360,
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap'
              }}
            >
              {r.title}
            </td>
            <td>{r.cuisine || '—'}</td>
            <td>{r.rating != null ? Number(r.rating).toFixed(1) : '—'}</td>
            <td>{r.total_time ?? '—'} min</td>
            <td>{r.serves || '—'}</td>
          </tr>
        ))}
      </tbody>
    </table>
  )
}
