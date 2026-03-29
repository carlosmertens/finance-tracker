import { Bar, BarChart, CartesianGrid, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = ['#C9913A', '#4EC88A', '#E05C5C', '#6B8EE8', '#E07D4A', '#4EC4C8', '#A06BE0']

const CATEGORY_LABELS = {
  food: 'Food',
  housing: 'Housing',
  utilities: 'Utilities',
  transport: 'Transport',
  entertainment: 'Entertain.',
  salary: 'Salary',
  other: 'Other',
}

const tooltipStyle = {
  background: '#191C25',
  border: '1px solid rgba(255,255,255,0.08)',
  borderRadius: '6px',
  color: '#EDE8DF',
  fontFamily: "'Syne', sans-serif",
  fontSize: '0.8rem',
}

function SpendingChart({ transactions }) {
  const expensesByCategory = transactions
    .filter(t => t.type === 'expense')
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount
      return acc
    }, {})

  const data = Object.entries(expensesByCategory).map(([category, value]) => ({
    name: CATEGORY_LABELS[category] || category,
    value,
  }))

  if (data.length === 0) {
    return (
      <div className="chart">
        <h2>Spending by Category</h2>
        <p className="no-data">No expense data to display</p>
      </div>
    )
  }

  return (
    <div className="chart">
      <h2>Spending by Category</h2>
      <ResponsiveContainer width="100%" height={280}>
        <BarChart data={data} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="2 4" vertical={false} stroke="rgba(255,255,255,0.06)" />
          <XAxis
            dataKey="name"
            tick={{ fontSize: 11, fill: '#666470', fontFamily: "'Syne', sans-serif" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `$${v}`}
            tick={{ fontSize: 11, fill: '#666470', fontFamily: "'JetBrains Mono', monospace" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [`$${value.toLocaleString()}`, 'Amount']}
            cursor={{ fill: 'rgba(255,255,255,0.03)' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SpendingChart
