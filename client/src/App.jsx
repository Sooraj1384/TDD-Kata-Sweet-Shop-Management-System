// client/src/App.jsx
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register'; // <--- Import the new page
import Dashboard from './pages/Dashboard';  

// Dashboard (Keep this as is for now)
// const Dashboard = () => (
//   <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center">
//     <h1 className="text-4xl font-bold mb-8 text-blue-600">Sweet Shop Dashboard</h1>
//     <div className="space-x-4">
//       <Link 
//         to="/login" 
//         className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
//       >
//         Login
//       </Link>
//       <Link 
//         to="/register" 
//         className="bg-green-500 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
//       >
//         Register
//       </Link>
//     </div>
//   </div>
// );

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;