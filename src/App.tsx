import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import { useInventory } from './hooks/useInventory';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';

function App() {
  // เรียกใช้ Custom Hook เพื่อดึง State และฟังก์ชันต่างๆ มาไว้เป็นศูนย์กลาง (Parent Component)
  const inventory = useInventory();

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 text-slate-800 font-sans">
        
        {/* แถบเมนูนำทาง (Navigation Bar) */}
        <nav className="bg-slate-900 text-white p-4 shadow-md">
          <div className="container mx-auto flex gap-6 items-center">
            <h1 className="text-xl font-bold text-blue-400 mr-4">📦 ระบบจัดการสต๊อก</h1>
            
            {/* ใช้ NavLink และเช็คค่า isActive เพื่อเปลี่ยนสี */}
            <NavLink 
              to="/" 
              className={({ isActive }) => 
                isActive 
                  ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1" 
                  : "text-slate-300 hover:text-white font-medium transition-colors"
              }
            >
              Dashboard
            </NavLink>
            
            <NavLink 
              to="/products" 
              className={({ isActive }) => 
                isActive 
                  ? "text-blue-400 font-bold border-b-2 border-blue-400 pb-1" 
                  : "text-slate-300 hover:text-white font-medium transition-colors"
              }
            >
              จัดการสินค้า
            </NavLink>
          </div>
        </nav>
        {/* ส่วนแสดงผลเนื้อหา (Routes) */}
        <main className="container mx-auto mt-6">
          <Routes>
            {/* หน้า Dashboard (รับแค่ตัวแปร products ไปคำนวณ) */}
            <Route path="/" element={<Dashboard products={inventory.products} />} />
            
            {/* หน้าจัดการสินค้า (รับทั้งตัวแปร products และฟังก์ชันต่างๆ ไปใช้งาน) */}
            <Route path="/products" element={<Products {...inventory} />} />
          </Routes>
        </main>
        
      </div>
    </BrowserRouter>
  );
}

export default App;