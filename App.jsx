import { useState, useEffect } from 'react';
import { LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';

function App() {
  const [role, setRole] = useState('Viewer');
  const [darkMode, setDarkMode] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterType, setFilterType] = useState('All');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTransaction, setNewTransaction] = useState({ name: '', amount: '', type: 'Income', date: new Date().toISOString().split('T')[0] });
  
  const [transactions, setTransactions] = useState([
    { id: 1, name: 'Grocery Shopping', amount: -2500, type: 'Food', date: '2024-04-01' },
    { id: 2, name: 'Salary Deposit', amount: 80000, type: 'Income', date: '2024-04-01' },
    { id: 3, name: 'Electricity Bill', amount: -1200, type: 'Utilities', date: '2024-03-28' },
    { id: 4, name: 'Restaurant', amount: -800, type: 'Food', date: '2024-03-27' },
    { id: 5, name: 'Freelance Project', amount: 15000, type: 'Income', date: '2024-03-25' },
    { id: 6, name: 'Gas Pump', amount: -1500, type: 'Transportation', date: '2024-03-24' },
  ]);

  // Load from localStorage on mount
  useEffect(() => {
    const savedTransactions = localStorage.getItem('financeTransactions');
    const savedRole = localStorage.getItem('userRole');
    const savedDarkMode = localStorage.getItem('darkMode');
    
    if (savedTransactions) setTransactions(JSON.parse(savedTransactions));
    if (savedRole) setRole(savedRole);
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode));
  }, []);

  // Save transactions to localStorage
  useEffect(() => {
    localStorage.setItem('financeTransactions', JSON.stringify(transactions));
  }, [transactions]);

  // Save role to localStorage
  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  // Save dark mode to localStorage
  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
  }, [darkMode]);

  // Add transaction
  const handleAddTransaction = () => {
    if (newTransaction.name && newTransaction.amount) {
      const amount = newTransaction.type === 'Income' ? parseInt(newTransaction.amount) : -parseInt(newTransaction.amount);
      setTransactions([
        ...transactions,
        {
          id: Math.max(...transactions.map(t => t.id), 0) + 1,
          name: newTransaction.name,
          amount,
          type: newTransaction.type,
          date: newTransaction.date,
        }
      ]);
      setNewTransaction({ name: '', amount: '', type: 'Income', date: new Date().toISOString().split('T')[0] });
      setShowAddModal(false);
    }
  };

  // Delete transaction
  const handleDeleteTransaction = (id) => {
    setTransactions(transactions.filter(tx => tx.id !== id));
  };

  // Filter and search transactions
  const filteredTransactions = transactions.filter(tx => {
    const matchesSearch = tx.name.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterType === 'All' || tx.type === filterType;
    return matchesSearch && matchesFilter;
  });

  // Chart data - Balance Trend
  const chartData = [
    { month: 'Mar 20', balance: 35000 },
    { month: 'Mar 27', balance: 42000 },
    { month: 'Apr 01', balance: 55000 },
  ];

  // Spending breakdown data
  const spendingData = transactions
    .filter(tx => tx.amount < 0)
    .reduce((acc, tx) => {
      const existing = acc.find(item => item.name === tx.type);
      if (existing) {
        existing.value += Math.abs(tx.amount);
      } else {
        acc.push({ name: tx.type, value: Math.abs(tx.amount) });
      }
      return acc;
    }, []);

  const COLORS = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#8b5cf6'];

  return (
    <div className={`min-h-screen transition-colors duration-300 p-8 ${darkMode ? 'bg-gradient-to-br from-slate-900 to-slate-800' : 'bg-gradient-to-br from-slate-50 to-slate-100'}`}>

      {/* Navbar */}
      <div className="flex justify-between items-center mb-12">
        <div>
          <h1 className={`text-4xl font-bold ${darkMode ? 'text-white' : 'text-slate-900'}`}>
            Finance Dashboard
          </h1>
          <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>Manage your finances with ease</p>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md focus:outline-none focus:ring-2 transition font-medium cursor-pointer ${
              darkMode 
                ? 'bg-slate-700 border border-slate-600 text-yellow-300 focus:ring-yellow-500' 
                : 'bg-white border border-slate-200 text-slate-700 focus:ring-blue-500'
            }`}>
            {darkMode ? '☀️' : '🌙'}
          </button>
          
          <select 
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`px-4 py-2.5 rounded-lg shadow-sm hover:shadow-md focus:outline-none focus:ring-2 transition font-medium cursor-pointer ${
              darkMode
                ? 'bg-slate-700 border border-slate-600 text-white focus:ring-blue-400'
                : 'bg-white border border-slate-200 text-slate-700 focus:ring-blue-500'
            }`}>
            <option>Viewer</option>
            <option>Admin</option>
          </select>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">

        <div className={`group relative p-7 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300 ease-out border ${
          darkMode 
            ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
            : 'bg-green-100/60 border-green-200/60 backdrop-blur-xl'
        }`}>
          <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 ${
            darkMode ? 'bg-gradient-to-br from-slate-600 to-transparent' : 'bg-gradient-to-br from-green-50 to-transparent'
          }`}></div>
          <div className="relative">
            <p className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Total Balance</p>
            <h2 className={`text-3xl font-bold mt-3 ${darkMode ? 'text-blue-400' : 'text-green-600'}`}>₹{(50000 + transactions.reduce((sum, tx) => sum + tx.amount, 0)).toLocaleString()}</h2>
            <p className={`text-xs mt-3 flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-green-500'}`}>
              <span>↑ 8.2%</span>
              <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>from last month</span>
            </p>
          </div>
        </div>

        <div className={`group relative p-7 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300 ease-out border ${
          darkMode 
            ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
            : 'bg-blue-100/60 border-blue-200/60 backdrop-blur-xl'
        }`}>
          <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 ${
            darkMode ? 'bg-gradient-to-br from-slate-600 to-transparent' : 'bg-gradient-to-br from-blue-50 to-transparent'
          }`}></div>
          <div className="relative">
            <p className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Income</p>
            <h2 className={`text-3xl font-bold mt-3 ${darkMode ? 'text-green-400' : 'text-blue-600'}`}>₹{transactions.filter(tx => tx.amount > 0).reduce((sum, tx) => sum + tx.amount, 0).toLocaleString()}</h2>
            <p className={`text-xs mt-3 flex items-center gap-1 ${darkMode ? 'text-slate-400' : 'text-blue-500'}`}>
              <span>↑ 12.5%</span>
              <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>from last month</span>
            </p>
          </div>
        </div>

        <div className={`group relative p-7 rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition duration-300 ease-out border ${
          darkMode 
            ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
            : 'bg-rose-100/60 border-rose-200/60 backdrop-blur-xl'
        }`}>
          <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition duration-300 ${
            darkMode ? 'bg-gradient-to-br from-slate-600 to-transparent' : 'bg-gradient-to-br from-red-50 to-transparent'
          }`}></div>
          <div className="relative">
            <p className={`text-sm font-medium ${darkMode ? 'text-slate-300' : 'text-slate-500'}`}>Expenses</p>
            <h2 className={`text-3xl font-bold mt-3 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>₹{Math.abs(transactions.filter(tx => tx.amount < 0).reduce((sum, tx) => sum + tx.amount, 0)).toLocaleString()}</h2>
            <p className={`text-xs mt-3 flex items-center gap-1 ${darkMode ? 'text-red-400' : 'text-red-500'}`}>
              <span>↓ 3.1%</span>
              <span className={darkMode ? 'text-slate-500' : 'text-slate-400'}>from last month</span>
            </p>
          </div>
        </div>

      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">

        <div className={`p-7 rounded-2xl shadow-md border ${
          darkMode 
            ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
            : 'bg-purple-100/60 border-purple-200/60 backdrop-blur-xl'
        }`}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Balance Trend</p>
              <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`}>Last 3 months</p>
            </div>
            <span className="text-2xl">📈</span>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke={darkMode ? '#475569' : '#e2e8f0'} />
              <XAxis stroke={darkMode ? '#94a3b8' : '#64748b'} />
              <YAxis stroke={darkMode ? '#94a3b8' : '#64748b'} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: darkMode ? '#1e293b' : '#fff',
                  border: `1px solid ${darkMode ? '#475569' : '#e2e8f0'}`,
                  color: darkMode ? '#fff' : '#000'
                }} 
              />
              <Legend />
              <Line type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={2} dot={{ fill: '#3b82f6' }} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className={`p-7 rounded-2xl shadow-md border ${
          darkMode 
            ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
            : 'bg-amber-100/60 border-amber-200/60 backdrop-blur-xl'
        }`}>
          <div className="flex justify-between items-start mb-6">
            <div>
              <p className={`font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Spending Breakdown</p>
              <p className={`text-sm mt-1 ${darkMode ? 'text-slate-400' : 'text-slate-400'}`}>By category</p>
            </div>
            <span className="text-2xl">📊</span>
          </div>
          {spendingData.length > 0 ? (
            <ResponsiveContainer width="100%" height={200}>
              <PieChart>
                <Pie data={spendingData} cx="50%" cy="50%" labelLine={false} label={({name}) => name} outerRadius={60} fill="#8884d8" dataKey="value">
                  {spendingData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: darkMode ? '#1e293b' : '#fff',
                    border: `1px solid ${darkMode ? '#475569' : '#e2e8f0'}`,
                    color: darkMode ? '#fff' : '#000'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className={`flex items-center justify-center h-48 rounded-xl ${darkMode ? 'bg-slate-600/50' : 'bg-slate-100'}`}>
              <p className={darkMode ? 'text-slate-400' : 'text-slate-400'}>No expense data yet</p>
            </div>
          )}
        </div>

      </div>

      {/* Transactions */}
      <div className={`p-7 rounded-2xl shadow-md border mb-8 ${
        darkMode 
          ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
          : 'bg-cyan-100/60 border-cyan-200/60 backdrop-blur-xl'
      }`}>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <h3 className={`text-lg font-semibold ${darkMode ? 'text-white' : 'text-slate-900'}`}>Transactions</h3>
          <button 
            onClick={() => role === 'Admin' && setShowAddModal(true)}
            className={`px-4 py-2 rounded-lg font-medium transition ${
              role === 'Admin'
                ? darkMode
                  ? 'bg-blue-600 hover:bg-blue-700 text-white cursor-pointer'
                  : 'bg-blue-500 hover:bg-blue-600 text-white cursor-pointer'
                : darkMode
                  ? 'text-slate-400 cursor-default'
                  : 'text-slate-400 cursor-default'
            }`}>
            {role === 'Admin' ? '+ Add Transaction' : 'View All'}
          </button>
        </div>

        {/* Search and Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="🔍 Search transactions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition ${
                darkMode
                  ? 'bg-slate-600 border-slate-500 text-white placeholder-slate-400 focus:ring-blue-400'
                  : 'bg-white/80 border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-blue-500'
              }`}
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className={`px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 transition font-medium cursor-pointer ${
              darkMode
                ? 'bg-slate-600 border-slate-500 text-white focus:ring-blue-400'
                : 'bg-white/80 border-slate-200 text-slate-700 focus:ring-blue-500'
            }`}
          >
            <option>All</option>
            <option>Income</option>
            <option>Food</option>
            <option>Utilities</option>
            <option>Transportation</option>
          </select>
        </div>

        {/* Transactions List */}
        {filteredTransactions.length > 0 ? (
          <div className="space-y-2">
            {filteredTransactions.map(tx => (
              <div 
                key={tx.id}
                className={`flex justify-between items-center p-4 rounded-lg transition border ${
                  darkMode
                    ? 'bg-slate-600/40 border-slate-500/50 hover:bg-slate-600/60'
                    : 'bg-white/20 border-white/30 hover:bg-white/40'
                }`}
              >
                <div className="flex-1">
                  <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-900'}`}>{tx.name}</p>
                  <p className={`text-xs ${darkMode ? 'text-slate-400' : 'text-slate-500'}`}>{tx.type} • {tx.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <p className={`text-lg font-semibold ${tx.amount > 0 ? (darkMode ? 'text-green-400' : 'text-green-600') : (darkMode ? 'text-red-400' : 'text-red-600')}`}>
                    {tx.amount > 0 ? '+' : ''} ₹{Math.abs(tx.amount).toLocaleString()}
                  </p>
                  {role === 'Admin' && (
                    <button
                      onClick={() => handleDeleteTransaction(tx.id)}
                      className={`px-3 py-1 rounded text-sm transition ${
                        darkMode
                          ? 'bg-red-600 hover:bg-red-700 text-white'
                          : 'bg-red-500 hover:bg-red-600 text-white'
                      }`}>
                      🗑️
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-12">
            <span className="text-5xl mb-3">🔍</span>
            <p className={`text-center ${darkMode ? 'text-slate-400' : 'text-slate-400'}`}>
              <span className="block font-medium">No transactions found</span>
              <span className="text-sm">{searchTerm ? 'Try adjusting your search' : filterType !== 'All' ? 'Try a different filter' : 'Start adding transactions'}</span>
            </p>
          </div>
        )}
      </div>

      {/* Add Transaction Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className={`rounded-2xl p-8 max-w-md w-full ${darkMode ? 'bg-slate-800' : 'bg-white'}`}>
            <h2 className={`text-2xl font-bold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Add Transaction</h2>
            
            <div className="space-y-4">
              <input
                type="text"
                placeholder="Transaction name"
                value={newTransaction.name}
                onChange={(e) => setNewTransaction({...newTransaction, name: e.target.value})}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 ${
                  darkMode
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:ring-blue-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-blue-500'
                }`}
              />
              
              <input
                type="number"
                placeholder="Amount"
                value={newTransaction.amount}
                onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 ${
                  darkMode
                    ? 'bg-slate-700 border-slate-600 text-white placeholder-slate-400 focus:ring-blue-400'
                    : 'bg-white border-slate-200 text-slate-900 placeholder-slate-400 focus:ring-blue-500'
                }`}
              />
              
              <select
                value={newTransaction.type}
                onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value})}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 ${
                  darkMode
                    ? 'bg-slate-700 border-slate-600 text-white focus:ring-blue-400'
                    : 'bg-white border-slate-200 text-slate-900 focus:ring-blue-500'
                }`}
              >
                <option>Income</option>
                <option>Food</option>
                <option>Utilities</option>
                <option>Transportation</option>
              </select>
              
              <input
                type="date"
                value={newTransaction.date}
                onChange={(e) => setNewTransaction({...newTransaction, date: e.target.value})}
                className={`w-full px-4 py-2.5 border rounded-lg focus:outline-none focus:ring-2 ${
                  darkMode
                    ? 'bg-slate-700 border-slate-600 text-white focus:ring-blue-400'
                    : 'bg-white border-slate-200 text-slate-900 focus:ring-blue-500'
                }`}
              />
            </div>
            
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setShowAddModal(false)}
                className={`flex-1 px-4 py-2.5 rounded-lg font-medium transition ${
                  darkMode
                    ? 'bg-slate-700 hover:bg-slate-600 text-white'
                    : 'bg-slate-200 hover:bg-slate-300 text-slate-900'
                }`}>
                Cancel
              </button>
              <button
                onClick={handleAddTransaction}
                className={`flex-1 px-4 py-2.5 rounded-lg font-medium text-white transition ${
                  darkMode
                    ? 'bg-blue-600 hover:bg-blue-700'
                    : 'bg-blue-500 hover:bg-blue-600'
                }`}>
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Insights */}
      <div className={`p-7 rounded-2xl shadow-md border ${
        darkMode 
          ? 'bg-slate-700/60 border-slate-600/60 backdrop-blur-xl' 
          : 'bg-indigo-100/60 border-indigo-200/60 backdrop-blur-xl'
      }`}>
        <h3 className={`text-lg font-semibold mb-6 ${darkMode ? 'text-white' : 'text-slate-900'}`}>Insights</h3>
        <ul className="space-y-4">
          <li className={`flex items-start gap-4 p-3 rounded-lg transition border ${
            darkMode
              ? 'bg-slate-600/40 border-slate-500/50 hover:bg-slate-600/60'
              : 'bg-white/20 border-white/20 hover:bg-white/40'
          }`}>
            <span className="text-xl">💡</span>
            <div>
              <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>Most Expensive Category</p>
              <p className={darkMode ? 'text-slate-400 text-sm' : 'text-slate-500 text-sm'}>Food expenses are your highest spending category</p>
            </div>
          </li>
          <li className={`flex items-start gap-4 p-3 rounded-lg transition border ${
            darkMode
              ? 'bg-slate-600/40 border-slate-500/50 hover:bg-slate-600/60'
              : 'bg-white/20 border-white/20 hover:bg-white/40'
          }`}>
            <span className="text-xl">📊</span>
            <div>
              <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>Spending Trend</p>
              <p className={darkMode ? 'text-slate-400 text-sm' : 'text-slate-500 text-sm'}>You've spent ₹{Math.abs(transactions.filter(tx => tx.amount < 0).reduce((sum, tx) => sum + tx.amount, 0)).toLocaleString()} this month</p>
            </div>
          </li>
          <li className={`flex items-start gap-4 p-3 rounded-lg transition border ${
            darkMode
              ? 'bg-slate-600/40 border-slate-500/50 hover:bg-slate-600/60'
              : 'bg-white/20 border-white/20 hover:bg-white/40'
          }`}>
            <span className="text-xl">💰</span>
            <div>
              <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>Total Transactions</p>
              <p className={darkMode ? 'text-slate-400 text-sm' : 'text-slate-500 text-sm'}>You have {transactions.length} transactions recorded</p>
            </div>
          </li>
          {role === 'Admin' && (
            <li className={`flex items-start gap-4 p-3 rounded-lg transition border ${
              darkMode
                ? 'bg-slate-600/40 border-blue-500/50 hover:bg-slate-600/60'
                : 'bg-white/20 border-indigo-300/50 hover:bg-white/40'
            }`}>
              <span className="text-xl">🔐</span>
              <div>
                <p className={`font-medium ${darkMode ? 'text-white' : 'text-slate-700'}`}>Admin Mode Active</p>
                <p className={darkMode ? 'text-slate-400 text-sm' : 'text-slate-500 text-sm'}>You can add, edit, and delete transactions</p>
              </div>
            </li>
          )}
        </ul>
      </div>

    </div>
  );
}

export default App;