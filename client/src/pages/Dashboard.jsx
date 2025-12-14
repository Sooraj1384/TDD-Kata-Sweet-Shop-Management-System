// client/src/pages/Dashboard.jsx
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const [sweets, setSweets] = useState([]);
  // Form State
  const [form, setForm] = useState({ name: '', price: '', category: '', quantity: '' });
  const [editingId, setEditingId] = useState(null); // Track if we are editing
  
  const [search, setSearch] = useState('');
  const [role, setRole] = useState('');
  const navigate = useNavigate();

  const fetchSweets = async (searchTerm = '') => {
    try {
      const url = searchTerm ? `/api/sweets/search?q=${searchTerm}` : '/api/sweets';
      const res = await fetch(url);
      const data = await res.json();
      setSweets(data);
    } catch (err) { console.error(err); }
  };

  useEffect(() => {
    fetchSweets();
    setRole(localStorage.getItem('role'));
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    navigate('/login');
  };

  // 1. HANDLE FORM SUBMIT (ADD or UPDATE)
  const handleFormSubmit = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem('token');
    if (!token) return alert('You must be logged in!');

    // DECIDE: Are we Adding or Updating?
    const url = editingId ? `/api/sweets/${editingId}` : '/api/sweets';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setForm({ name: '', price: '', category: '', quantity: '' }); // Clear form
        setEditingId(null); // Exit edit mode
        fetchSweets();
        alert(editingId ? 'Sweet Updated!' : 'Sweet Added!');
      } else {
        alert('Operation failed.');
      }
    } catch (err) { console.error(err); }
  };

  // 2. PREPARE EDIT
  const handleEditClick = (sweet) => {
    setEditingId(sweet._id);
    setForm({ 
      name: sweet.name, 
      price: sweet.price, 
      category: sweet.category, 
      quantity: sweet.quantity 
    });
    // Scroll to top to see form
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // 3. CANCEL EDIT
  const handleCancelEdit = () => {
    setEditingId(null);
    setForm({ name: '', price: '', category: '', quantity: '' });
  };

  // ADMIN ACTION: Restock
  const handleRestock = async (id) => {
    const amount = prompt("How many items do you want to add?", "10");
    if (!amount) return;
    const token = localStorage.getItem('token');
    try {
      const res = await fetch(`/api/sweets/${id}/restock`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify({ quantity: amount })
      });
      if (res.ok) { fetchSweets(); alert("Stock updated!"); }
    } catch (err) { console.error(err); }
  };

  // ADMIN ACTION: Delete
  const handleDelete = async (id) => {
    if(!confirm("Are you sure?")) return;
    const token = localStorage.getItem('token');
    try {
      await fetch(`/api/sweets/${id}`, { method: 'DELETE', headers: { 'x-auth-token': token } });
      fetchSweets();
    } catch (err) { console.error(err); }
  };

  // CUSTOMER ACTION: Purchase
  const handlePurchase = async (id) => {
    const token = localStorage.getItem('token');
    if (!token) return alert('Please login.');
    try {
      const res = await fetch(`/api/sweets/${id}/purchase`, { method: 'POST', headers: { 'x-auth-token': token } });
      if (res.ok) { fetchSweets(); alert("Purchased!"); }
      else alert("Purchase failed");
    } catch (err) { console.error(err); }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold text-blue-700">Sweet Shop Dashboard</h1>
          <p className="text-gray-600">Welcome, <span className="font-bold capitalize">{role || 'Guest'}</span></p>
        </div>
        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600">Logout</button>
      </div>

      <div className="mb-8">
        <input type="text" placeholder="Search..." className="w-full p-3 border rounded shadow-sm focus:ring-2 focus:ring-blue-400"
          value={search} onChange={(e) => { setSearch(e.target.value); fetchSweets(e.target.value); }} />
      </div>

      {/* Admin Form (Dual Mode: Add / Edit) */}
      {role === 'admin' && (
        <div className={`p-6 rounded shadow-md mb-8 border-l-4 ${editingId ? 'bg-yellow-50 border-yellow-500' : 'bg-white border-purple-500'}`}>
          <h2 className={`text-xl font-bold mb-4 ${editingId ? 'text-yellow-700' : 'text-purple-700'}`}>
            {editingId ? 'Edit Sweet Details' : 'Add New Sweet'}
          </h2>
          <form onSubmit={handleFormSubmit} className="flex gap-4 flex-wrap items-end">
            <div><label className="block text-xs font-bold text-gray-600">Name</label>
            <input className="border p-2 rounded" value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required /></div>
            
            <div><label className="block text-xs font-bold text-gray-600">Price</label>
            <input type="number" className="border p-2 rounded" value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required /></div>
            
            <div><label className="block text-xs font-bold text-gray-600">Category</label>
            <input className="border p-2 rounded" value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required /></div>
            
            {/* Quantity is read-only in Edit mode (use restock instead) */}
            <div><label className="block text-xs font-bold text-gray-600">Qty</label>
            <input type="number" className="border p-2 rounded bg-gray-50" value={form.quantity} 
              onChange={(e) => setForm({...form, quantity: e.target.value})} 
              disabled={!!editingId} // Disable quantity edit (use restock for that)
              required /></div>

            <button type="submit" className={`px-6 py-2 rounded text-white ${editingId ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-purple-600 hover:bg-purple-700'}`}>
              {editingId ? 'Update Sweet' : 'Add Sweet'}
            </button>
            
            {editingId && (
              <button type="button" onClick={handleCancelEdit} className="bg-gray-500 text-white px-4 py-2 rounded hover:bg-gray-600">
                Cancel
              </button>
            )}
          </form>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {sweets.map((sweet) => (
          <div key={sweet._id} className="bg-white p-6 rounded shadow hover:shadow-lg transition flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-start">
                <h3 className="text-xl font-bold">{sweet.name}</h3>
                <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full">{sweet.category}</span>
              </div>
              <div className="flex justify-between items-center mt-4">
                <span className="text-2xl font-bold text-green-600">${sweet.price}</span>
                <span className={`text-sm font-bold ${sweet.quantity > 0 ? 'text-blue-600' : 'text-red-500'}`}>
                  {sweet.quantity > 0 ? `Stock: ${sweet.quantity}` : 'Out of Stock'}
                </span>
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-2">
              {role === 'admin' ? (
                <>
                  <div className="flex gap-2">
                    <button onClick={() => handleRestock(sweet._id)} className="flex-1 bg-green-100 text-green-800 hover:bg-green-200 font-bold py-1 rounded text-sm">+ Stock</button>
                    <button onClick={() => handleEditClick(sweet)} className="flex-1 bg-yellow-100 text-yellow-800 hover:bg-yellow-200 font-bold py-1 rounded text-sm">Edit</button>
                  </div>
                  <button onClick={() => handleDelete(sweet._id)} className="w-full bg-red-100 text-red-800 hover:bg-red-200 font-bold py-1 rounded text-sm">Delete</button>
                </>
              ) : (
                <button onClick={() => handlePurchase(sweet._id)} disabled={sweet.quantity === 0}
                  className={`w-full py-2 rounded text-white font-bold ${sweet.quantity > 0 ? 'bg-blue-600 hover:bg-blue-700' : 'bg-gray-400 cursor-not-allowed'}`}>
                  {sweet.quantity > 0 ? 'Buy Now' : 'Sold Out'}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;