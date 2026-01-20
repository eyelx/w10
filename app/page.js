'use client';

import { useState, useEffect } from 'react';

export default function Home() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/gpf')
      .then((res) => res.json())
      .then((result) => {
        if (result.success) {
          setItems(result.data);
        }
        setLoading(false);
      })
      .catch((error) => {
        console.error('Error:', error);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="p-10 text-center text-blue-600 animate-pulse">กำลังโหลดข้อมูลสมาชิก...</div>;

  return (
    <div className="min-h-screen bg-gray-50 p-8 font-sans">
      <div className="max-w-6xl mx-auto">
        
    
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            👥 สถิติจำนวนสมาชิก กบข. แยกตามสังกัด
          </h1>
          <p className="text-gray-500 mt-2">
            ข้อมูล ณ วันที่: <span className="font-semibold text-blue-600">
              {items.length > 0 ? new Date(items[0].ValueDate).toLocaleDateString('th-TH') : '-'}
            </span>
          </p>
          <div className="mt-4 inline-block bg-white px-4 py-2 rounded shadow-sm border text-sm">
            <span className="font-semibold text-gray-700">จำนวนรายการทั้งหมด: </span> 
            <span className="text-blue-600 font-bold">{items.length}</span> รายการ
          </div>
        </div>

        <div className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-indigo-600 text-white uppercase text-xs">
                <tr>
                  <th className="px-6 py-4 w-16 text-center">#</th>
                  <th className="px-6 py-4">ประเภทข้าราชการ (Division)</th>
                  <th className="px-6 py-4 text-right">จำนวนสมาชิก (คน)</th>
                  <th className="px-6 py-4 text-right">สัดส่วน (%)</th>
                  <th className="px-6 py-4">กราฟแท่งเปรียบเทียบ</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {items.map((item, index) => {
                   
                   const percent = (item.PercentOfEmployee * 100).toFixed(2);
                   
                   return (
                    <tr key={index} className="hover:bg-indigo-50 transition-colors">
                      <td className="px-6 py-4 text-center text-gray-400 font-mono">{index + 1}</td>
                      
                      <td className="px-6 py-4 font-semibold text-gray-800 text-base">
                        {item.DivisionName}
                      </td>

                     
                      <td className="px-6 py-4 text-right font-mono text-gray-700">
                        {Number(item.NoOfEmployee).toLocaleString()}
                      </td>

                    
                      <td className="px-6 py-4 text-right font-bold text-indigo-600">
                        {percent}%
                      </td>

                     
                      <td className="px-6 py-4 w-1/3">
                        <div className="w-full bg-gray-200 rounded-full h-2.5">
                          <div 
                            className="bg-indigo-600 h-2.5 rounded-full" 
                            style={{ width: `${percent}%` }}
                          ></div>
                        </div>
                      </td>
                    </tr>
                   );
                })}
              </tbody>
            </table>
          </div>
        </div>
        
        <div className="mt-4 text-xs text-gray-400 text-right">
           แหล่งข้อมูล: GPF Open Data API (opn00008)
        </div>

      </div>
    </div>
  );
}