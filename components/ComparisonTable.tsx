import { products } from "@/data/products";

export default function ComparisonTable() {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="bg-brand-purple text-white">
            <th className="p-3 text-left">Software</th>
            <th className="p-3 text-left">Price</th>
            <th className="p-3 text-left">Best For</th>
            <th className="p-3 text-left">Schedule C</th>
          </tr>
        </thead>
        <tbody>
          {products.map((p) => (
            <tr key={p.id} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="p-3 font-bold text-brand-purple">{p.name}</td>
              <td className="p-3">{p.price}</td>
              <td className="p-3">{p.bestFor}</td>
              <td className="p-3 text-green-600 font-medium">✓ Included</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}