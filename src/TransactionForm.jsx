import { useState } from 'react'

import { CATEGORIES } from './constants';

function TransactionForm({ onAdd }) {
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");
  const [type, setType] = useState("expense");
  const [category, setCategory] = useState("food");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const next = {};
    if (!description.trim()) next.description = "Description is required.";
    const parsedAmount = parseFloat(amount);
    if (!amount) next.amount = "Amount is required.";
    else if (Number.isNaN(parsedAmount) || parsedAmount <= 0) next.amount = "Amount must be a positive number.";
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const next = validate();
    if (Object.keys(next).length > 0) {
      setErrors(next);
      return;
    }

    onAdd({
      id: Date.now(),
      description: description.trim(),
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toISOString().split('T')[0],
    });

    setDescription("");
    setAmount("");
    setType("expense");
    setCategory("food");
    setErrors({});
  };

  return (
    <div className="add-transaction">
      <h2>Add Transaction</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="field">
          <input
            type="text"
            placeholder="Description"
            value={description}
            onChange={(e) => { setDescription(e.target.value); setErrors(prev => ({ ...prev, description: undefined })); }}
            className={errors.description ? "input-error" : ""}
          />
          {errors.description && <span className="field-error">{errors.description}</span>}
        </div>
        <div className="field">
          <input
            type="number"
            placeholder="Amount"
            value={amount}
            onChange={(e) => { setAmount(e.target.value); setErrors(prev => ({ ...prev, amount: undefined })); }}
            className={errors.amount ? "input-error" : ""}
            min="0"
          />
          {errors.amount && <span className="field-error">{errors.amount}</span>}
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)}>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          {CATEGORIES.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>
    </div>
  );
}

export default TransactionForm
