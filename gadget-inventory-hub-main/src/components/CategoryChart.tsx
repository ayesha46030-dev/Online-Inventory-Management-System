import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { useInventory } from "@/context/InventoryContext";

const COLORS = ["#1F7A8C", "#FF6B35", "#1F7A8C", "#FF6B35", "#1F7A8C"];

const CategoryChart = () => {
  const { products } = useInventory();

  const data = Object.entries(
    products.reduce<Record<string, number>>((acc, p) => {
      acc[p.category] = (acc[p.category] || 0) + p.stock;
      return acc;
    }, {})
  ).map(([name, qty]) => ({ name: name.length > 12 ? name.slice(0, 12) + "…" : name, qty }));

  return (
    <div className="rounded-2xl bg-card p-5 volt-shadow">
      <h3 className="mb-4 text-sm font-semibold text-foreground">Stock by Category</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barCategoryGap="25%">
          <XAxis dataKey="name" tick={{ fontSize: 11, fill: "hsl(0 0% 45%)" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: "hsl(0 0% 45%)" }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: 12, border: "none", boxShadow: "0 12px 24px -8px rgba(0,0,0,0.08)" }} />
          <Bar dataKey="qty" radius={[8, 8, 0, 0]}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default CategoryChart;
