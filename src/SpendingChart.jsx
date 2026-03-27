import { Bar, BarChart, CartesianGrid, Cell, Tooltip, XAxis, YAxis } from 'recharts'

const COLORS = ['#FF8042', '#0088FE', '#FF6B6B', '#FFBB28', '#A28CF6', '#00C49F', '#4ECDC4']

const CATEGORY_LABELS = {
  food: 'Food',
  housing: 'Housing',
  utilities: 'Utilities',
  transport: 'Transport',
  entertainment: 'Entertainment',
  salary: 'Salary',
  other: 'Other',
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
      <BarChart width={700} height={320} data={data} margin={{ top: 8, right: 16, left: 0, bottom: 4 }}>
        <CartesianGrid strokeDasharray="3 3" vertical={false} />
        <XAxis dataKey="name" tick={{ fontSize: 13 }} />
        <YAxis tickFormatter={(v) => `$${v}`} tick={{ fontSize: 13 }} />
        <Tooltip formatter={(value) => `$${value}`} />
        <Bar dataKey="value" radius={[4, 4, 0, 0]}>
          {data.map((entry, index) => (
            <Cell key={entry.name} fill={COLORS[index % COLORS.length]} />
          ))}
        </Bar>
      </BarChart>
    </div>
  )
}

export default SpendingChart
