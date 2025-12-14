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

    const url = editingId ? `/api/sweets/${editingId}` : '/api/sweets';
    const method = editingId ? 'PUT' : 'POST';

    try {
      const res = await fetch(url, {
        method: method,
        headers: { 'Content-Type': 'application/json', 'x-auth-token': token },
        body: JSON.stringify(form)
      });

      if (res.ok) {
        setForm({ name: '', price: '', category: '', quantity: '' });
        setEditingId(null);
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
    // ENHANCEMENT: Changed background to a soft gray, applied sans font
    <div className="min-h-screen bg-gray-100 p-8 font-sans">
      
      {/* Header - ENHANCEMENT: Larger, more defined header */}
      <div className="flex justify-between items-center mb-10 border-b pb-4">
        <div>
          <h1 className="text-4xl font-extrabold text-indigo-700 tracking-tight">
            🍬 Sweet Shop Inventory
          </h1>
          <p className="text-gray-500 mt-1">
            Welcome, <span className="font-semibold capitalize text-indigo-600">{role || 'Guest'}</span>
          </p>
        </div>
        <button onClick={handleLogout} className="bg-red-500 text-white px-5 py-2 rounded-lg shadow-md hover:bg-red-600 transition duration-150">
          Logout
        </button>
      </div>

      {/* Search Bar - ENHANCEMENT: More prominent shadow */}
      <div className="mb-10">
        <input type="text" placeholder="Search sweets by Name or Category..." 
          className="w-full p-4 border rounded-xl shadow-lg focus:outline-none focus:ring-4 focus:ring-indigo-300 transition duration-300"
          value={search} onChange={(e) => { setSearch(e.target.value); fetchSweets(e.target.value); }} />
      </div>

      {/* Admin Form (Dual Mode: Add / Edit) - ENHANCEMENT: Shadow, rounded corners, grid layout for form */}
      {role === 'admin' && (
        <div className={`p-6 rounded-xl shadow-xl mb-10 transition duration-300 border-t-4 
          ${editingId ? 'bg-yellow-50 border-yellow-500' : 'bg-white border-indigo-600'}`}>
          
          <h2 className={`text-2xl font-bold mb-5 ${editingId ? 'text-yellow-700' : 'text-indigo-700'}`}>
            {editingId ? '✏️ Edit Sweet Details' : '📦 Add New Inventory'}
          </h2>
          
          <form onSubmit={handleFormSubmit} className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            
            {/* Input Group: Name */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Name</label>
              <input className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-indigo-400 transition" 
                value={form.name} onChange={(e) => setForm({...form, name: e.target.value})} required />
            </div>
            
            {/* Input Group: Price */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Price</label>
              <input type="number" step="0.01" className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-indigo-400 transition" 
                value={form.price} onChange={(e) => setForm({...form, price: e.target.value})} required />
            </div>
            
            {/* Input Group: Category */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Category</label>
              <input className="border p-2 rounded-lg w-full focus:ring-2 focus:ring-indigo-400 transition" 
                value={form.category} onChange={(e) => setForm({...form, category: e.target.value})} required />
            </div>
            
            {/* Input Group: Quantity (Disabled in Edit Mode) */}
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">Qty</label>
              <input type="number" className="border p-2 rounded-lg w-full bg-gray-100" 
                value={form.quantity} 
                onChange={(e) => setForm({...form, quantity: e.target.value})} 
                disabled={!!editingId} 
                required />
            </div>

            {/* Submit Button */}
            <button type="submit" className={`px-5 py-2.5 rounded-lg text-white font-medium shadow-md transition duration-150
                ${editingId ? 'bg-yellow-600 hover:bg-yellow-700' : 'bg-indigo-600 hover:bg-indigo-700'}`}>
              {editingId ? 'Update Item' : 'Add Stock'}
            </button>
            
            {/* Cancel Button */}
            {editingId && (
              <button type="button" onClick={handleCancelEdit} 
                className="bg-gray-500 text-white px-5 py-2.5 rounded-lg hover:bg-gray-600 transition duration-150">
                Cancel
              </button>
            )}
          </form>
        </div>
      )}

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {sweets.map((sweet) => (
          // CARD ENHANCEMENT: Rounded corners, strong shadow, hover animation
          <div key={sweet._id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 flex flex-col justify-between border border-gray-100">
            <div>
              <div className="flex justify-between items-start mb-3">
                <h3 className="text-2xl font-bold text-gray-800">{sweet.name}</h3>
                {/* Category Tag - ENHANCEMENT: Pink tag */}
                <span className="bg-pink-100 text-pink-800 text-xs px-3 py-1 rounded-full font-semibold">{sweet.category}</span>
              </div>
              <div className="flex justify-between items-center mt-4 border-t pt-3">
                <span className="text-3xl font-extrabold text-green-600">${sweet.price}</span>
                {/* Stock Indicator - ENHANCEMENT: Clearer status text */}
                <span className={`text-base font-semibold ${sweet.quantity > 0 ? 'text-blue-600' : 'text-red-500'}`}>
                  {sweet.quantity > 0 ? `In Stock: ${sweet.quantity}` : 'Sold Out!'}
                </span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-3">
              {role === 'admin' ? (
                // ADMIN BUTTONS - ENHANCEMENT: Solid color buttons with shadow
                <>
                  <div className="flex gap-2">
                    <button onClick={() => handleRestock(sweet._id)} 
                      className="flex-1 bg-green-500 text-white hover:bg-green-600 font-medium py-2 rounded-lg text-sm transition duration-150 shadow-md">
                      + Restock
                    </button>
                    <button onClick={() => handleEditClick(sweet)} 
                      className="flex-1 bg-yellow-500 text-white hover:bg-yellow-600 font-medium py-2 rounded-lg text-sm transition duration-150 shadow-md">
                      Edit Details
                    </button>
                  </div>
                  <button onClick={() => handleDelete(sweet._id)} 
                    className="w-full bg-red-500 text-white hover:bg-red-600 font-medium py-2 rounded-lg text-sm transition duration-150 shadow-md">
                    Remove Item
                  </button>
                </>
              ) : (
                // CUSTOMER BUTTON - ENHANCEMENT: Primary indigo color, clear disabled state
                <button onClick={() => handlePurchase(sweet._id)} disabled={sweet.quantity === 0}
                  className={`w-full py-3 rounded-lg text-white font-bold transition duration-150 shadow-lg 
                    ${sweet.quantity > 0 ? 'bg-indigo-600 hover:bg-indigo-700' : 'bg-gray-400 cursor-not-allowed'}`}>
                  {sweet.quantity > 0 ? '🛒 Buy Now' : 'Sold Out'}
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