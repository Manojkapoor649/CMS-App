import { useState } from 'react'

type InventoryItem = {
  id: number
  name: string
  location: string
  qty: number
}

const initialInventory: InventoryItem[] = [
  { id: 101, name: 'Office Desk', location: 'Warehouse A', qty: 24 },
  { id: 102, name: 'Printer', location: 'Warehouse B', qty: 9 },
  { id: 103, name: 'Whiteboard', location: 'Warehouse A', qty: 3 },
  { id: 104, name: 'Monitor', location: 'Warehouse C', qty: 14 },
]

export default function InventoryManagement() {
  const [inventory] = useState<InventoryItem[]>(initialInventory)

  return (
    <div className="space-y-8">
      <section className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Inventory Management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Track inventory levels</h1>
          </div>
          <div className="rounded-3xl bg-slate-50 px-6 py-4 text-slate-700">
            Total items: <span className="font-semibold text-slate-900">{inventory.length}</span>
          </div>
        </div>
      </section>

      <section className="overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-slate-200">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-slate-100 text-sm text-slate-600">
            <tr>
              <th className="p-5">Item ID</th>
              <th className="p-5">Item</th>
              <th className="p-5">Location</th>
              <th className="p-5">Quantity</th>
              <th className="p-5">Status</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {inventory.map((item) => (
              <tr key={item.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="p-5">{item.id}</td>
                <td className="p-5 font-medium">{item.name}</td>
                <td className="p-5">{item.location}</td>
                <td className="p-5">{item.qty}</td>
                <td className="p-5">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${item.qty < 5 ? 'bg-rose-100 text-rose-700' : 'bg-emerald-100 text-emerald-700'}`}>
                    {item.qty < 5 ? 'Low Stock' : 'In Stock'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
