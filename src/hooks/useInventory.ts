import { useState } from 'react';
import type { Product } from '../types';

export const useInventory = () => {
  // สร้าง State สำหรับเก็บข้อมูลสินค้าแบบ Array
  const [products, setProducts] = useState<Product[]>([]);

  // 1. ฟังก์ชันเพิ่มสินค้า
  const addProduct = (newProduct: Omit<Product, 'id'>) => {
    const product: Product = {
      ...newProduct,
      id: Date.now(), // ใช้เวลาปัจจุบันสร้าง ID ไม่ให้ซ้ำกัน
    };
    // กฎเหล็กของ React: ห้ามแก้ข้อมูลเดิมโดยตรง ต้องสร้างใหม่เสมอด้วย Spread Operator [...]
    setProducts([...products, product]); 
  };

  // 2. ฟังก์ชันอัปเดตจำนวนสินค้า (+1 หรือ -1)
  const updateQuantity = (id: number, delta: number) => {
    // ใช้ .map() เพื่อวนลูปหาตัวที่ต้องการแก้
    setProducts(products.map(product => {
      if (product.id === id) {
        const newQuantity = product.quantity + delta;
        // เช็คเงื่อนไขห้ามจำนวนสต๊อกต่ำกว่า 0 ตามโจทย์
        return { ...product, quantity: newQuantity >= 0 ? newQuantity : 0 }; 
      }
      return product;
    }));
  };

  // 3. ฟังก์ชันลบสินค้า
  const deleteProduct = (id: number) => {
    // ใช้ .filter() เพื่อคัดกรองเอาเฉพาะสินค้าที่ ID ไม่ตรงกับที่ถูกกดลบ
    setProducts(products.filter(product => product.id !== id));
  };

  // ส่งค่าตัวแปรและฟังก์ชันทั้งหมดออกไปให้ Component อื่นเรียกใช้
  return { products, addProduct, updateQuantity, deleteProduct };
};