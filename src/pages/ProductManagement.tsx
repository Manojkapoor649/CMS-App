import { useMemo, useState } from 'react'

type Product = {
  id: number
  name: string
  category: string
  price: number
  stock: number
}

const initialProducts: Product[] = [
  { id: 1, name: 'Office Chair', category: 'Furniture', price: 3500, stock: 18 },
  { id: 2, name: 'Laptop', category: 'Electronics', price: 52000, stock: 7 },
  { id: 3, name: 'Notebook Pack', category: 'Stationery', price: 180, stock: 42 },
  { id: 4, name: 'Desk Lamp', category: 'Accessories', price: 850, stock: 26 },
]

export default function ProductManagement() {
  const [products] = useState<Product[]>(initialProducts)
  const [search, setSearch] = useState('')

  const filtered = useMemo(
    () =>
      products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
      ),
    [products, search]
  )

  return (
    <div className="space-y-8">
      <header className="rounded-[2rem] bg-white p-8 shadow-lg shadow-slate-200">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Product Management</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Manage your product catalog</h1>
          </div>
          <input
            className="w-full max-w-sm rounded-3xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-900 outline-none focus:border-slate-900"
            placeholder="Search by product or category"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </header>

      <section className="overflow-hidden rounded-[2rem] bg-white shadow-lg shadow-slate-200">
        <table className="min-w-full border-collapse text-left">
          <thead className="bg-slate-100 text-sm text-slate-600">
            <tr>
              <th className="p-5">ID</th>
              <th className="p-5">Product</th>
              <th className="p-5">Category</th>
              <th className="p-5">Price</th>
              <th className="p-5">Stock</th>
              <th className="p-5">Actions</th>
            </tr>
          </thead>
          <tbody className="text-slate-700">
            {filtered.map((product) => (
              <tr key={product.id} className="border-t border-slate-200 hover:bg-slate-50">
                <td className="p-5">{product.id}</td>
                <td className="p-5 font-medium">{product.name}</td>
                <td className="p-5">{product.category}</td>
                <td className="p-5">₹ {product.price.toLocaleString()}</td>
                <td className="p-5">{product.stock}</td>
                <td className="p-5 space-x-2">
                  <button className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:bg-slate-100">Edit</button>
                  <button className="rounded-2xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm text-rose-700 transition hover:bg-rose-100">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
