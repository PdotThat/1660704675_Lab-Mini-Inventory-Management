import type { Product } from '../types';

// กำหนดว่าหน้านี้ต้องรับข้อมูล (Props) อะไรเข้ามาบ้าง
interface DashboardProps {
  products: Product[];
}

export default function Dashboard({ products }: DashboardProps) {
  // 1. คำนวณจำนวนรายการสินค้าทั้งหมด
  const totalItems = products.length;

  // 2. คำนวณมูลค่ารวมของสต๊อก (ใช้ .reduce นำราคากับจำนวนมาคูณและบวกทบกันไปเรื่อยๆ)
  const totalValue = products.reduce((sum, product) => sum + (product.price * product.quantity), 0);

  // 3. หาสินค้าที่ของหมด (ใช้ .filter กรองตัวที่ quantity เป็น 0 แล้วนับจำนวน)
  const outOfStockCount = products.filter(product => product.quantity === 0).length;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">Dashboard ภาพรวมสต๊อกสินค้า</h1>
      
      {/* สร้าง Grid แบ่งเป็น 3 คอลัมน์ด้วย Tailwind CSS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* กล่องที่ 1: จำนวนรายการ */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-slate-500 text-sm font-medium mb-2">จำนวนรายการสินค้าทั้งหมด</h2>
          <p className="text-4xl font-bold text-blue-600">{totalItems} <span className="text-lg font-normal text-slate-500">รายการ</span></p>
        </div>

        {/* กล่องที่ 2: มูลค่ารวม */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-slate-500 text-sm font-medium mb-2">มูลค่ารวมของสต๊อก</h2>
          <p className="text-4xl font-bold text-emerald-600">฿{totalValue.toLocaleString()}</p>
        </div>

        {/* กล่องที่ 3: สินค้าที่หมดสต๊อก */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <h2 className="text-slate-500 text-sm font-medium mb-2">สินค้าที่ของหมด (Out of Stock)</h2>
          <p className="text-4xl font-bold text-rose-600">{outOfStockCount} <span className="text-lg font-normal text-slate-500">รายการ</span></p>
        </div>

      </div>
    </div>
  );
}