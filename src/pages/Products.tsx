import { useState } from 'react';
import type { Product } from '../types';

// กำหนด Props ที่ต้องรับมาจาก Custom Hook
interface ProductsProps {
  products: Product[];
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateQuantity: (id: number, delta: number) => void;
  deleteProduct: (id: number) => void;
}

export default function Products({ products, addProduct, updateQuantity, deleteProduct }: ProductsProps) {
  // State สำหรับช่องค้นหา
  const [searchQuery, setSearchQuery] = useState('');
  
  // State สำหรับเก็บข้อมูลในฟอร์ม
  const [formData, setFormData] = useState({ name: '', price: '', quantity: '' });

  // ฟังก์ชันจัดการเมื่อกดปุ่ม "เพิ่มสินค้า"
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault(); // ป้องกันหน้าเว็บรีเฟรช
    
    // ดักไว้ไม่ให้เพิ่มถ้ากรอกข้อมูลไม่ครบ
    if (!formData.name || !formData.price || !formData.quantity) return;
    
    // เรียกใช้ฟังก์ชัน addProduct ที่ส่งมาจาก Props
    addProduct({
      name: formData.name,
      price: Number(formData.price),
      quantity: Number(formData.quantity)
    });
    
    // ล้างข้อมูลฟอร์มให้ว่างหลังจากเพิ่มเสร็จ
    setFormData({ name: '', price: '', quantity: '' }); 
  };

  // กรองรายการสินค้าแบบ Real-time ตามคำค้นหา
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6 text-slate-800">จัดการสินค้า</h1>

      {/* 1. ฟอร์มเพิ่มสินค้า */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 mb-8">
        <h2 className="text-lg font-semibold mb-4 text-slate-700">เพิ่มสินค้าใหม่</h2>
        <form onSubmit={handleSubmit} className="flex flex-col md:flex-row gap-4 items-end">
          <div className="w-full">
            <label className="block text-sm text-slate-600 mb-1">ชื่อสินค้า</label>
            <input 
              type="text" 
              className="border border-slate-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              value={formData.name} 
              onChange={e => setFormData({...formData, name: e.target.value})} 
            />
          </div>
          <div className="w-full">
            <label className="block text-sm text-slate-600 mb-1">ราคา (บาท)</label>
            <input 
              type="number" 
              className="border border-slate-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              value={formData.price} 
              onChange={e => setFormData({...formData, price: e.target.value})} 
            />
          </div>
          <div className="w-full">
            <label className="block text-sm text-slate-600 mb-1">จำนวนเริ่มต้น</label>
            <input 
              type="number" 
              className="border border-slate-300 p-2 rounded-lg w-full focus:outline-none focus:ring-2 focus:ring-blue-500" 
              value={formData.quantity} 
              onChange={e => setFormData({...formData, quantity: e.target.value})} 
            />
          </div>
          <button type="submit" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition w-full md:w-auto font-medium">
            เพิ่มสินค้า
          </button>
        </form>
      </div>

      {/* 2. ระบบค้นหาสินค้า (Search Bar) */}
      <div className="mb-6">
        <input 
          type="text" 
          placeholder="🔍 ค้นหาสินค้าด้วยชื่อ..." 
          className="border border-slate-300 p-3 rounded-lg w-full md:w-1/2 focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      {/* 3. รายการสินค้า (List) */}
      <div className="space-y-4">
        {filteredProducts.length === 0 ? (
          <p className="text-slate-500 text-center py-8">ไม่มีข้อมูลสินค้า</p>
        ) : (
          filteredProducts.map(product => (
            <div 
              key={product.id} 
              // Conditional Styling: ถ้ารายการสินค้าไหนที่สต๊อกเป็น 0 ให้เป็นสี bg-red-50 ตามโจทย์
              className={`flex flex-col md:flex-row justify-between md:items-center p-4 border rounded-xl shadow-sm transition-all
                ${product.quantity === 0 ? 'bg-red-50 border-red-200' : 'bg-white border-slate-200 hover:border-blue-300'}`}
            >
              <div className="mb-4 md:mb-0">
                <h3 className="font-bold text-lg text-slate-800">
                  {product.name} 
                  {product.quantity === 0 && <span className="text-red-600 text-sm ml-2 bg-red-100 px-2 py-1 rounded-full border border-red-200">สินค้าหมด</span>}
                </h3>
                <p className="text-sm text-slate-600 mt-1">
                  ราคา: <span className="font-medium text-emerald-600">฿{product.price.toLocaleString()}</span> | 
                  คงเหลือ: <span className="font-medium ml-1">{product.quantity}</span>
                </p>
              </div>
              
              {/* ปุ่มจัดการ (+, -, ลบ) */}
              <div className="flex gap-2">
                <button onClick={() => updateQuantity(product.id, -1)} className="bg-slate-100 border border-slate-300 px-4 py-1.5 rounded-lg hover:bg-slate-200 text-slate-700 font-bold transition">-</button>
                <button onClick={() => updateQuantity(product.id, 1)} className="bg-slate-100 border border-slate-300 px-4 py-1.5 rounded-lg hover:bg-slate-200 text-slate-700 font-bold transition">+</button>
                <button onClick={() => deleteProduct(product.id)} className="bg-rose-500 text-white px-4 py-1.5 rounded-lg hover:bg-rose-600 transition ml-2 shadow-sm">ลบ</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}