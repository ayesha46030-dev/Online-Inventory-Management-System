import { useInventory } from "@/context/InventoryContext";
import { categories } from "@/data/products";
import { motion } from "framer-motion";
import { Headphones, Watch, Battery, Smartphone, Speaker } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Headphones,
  "Smart Devices": Watch,
  "Chargers & Cables": Battery,
  Accessories: Smartphone,
  Speakers: Speaker,
};

const Categories = () => {
  const { products } = useInventory();

  const stats = categories.map((cat) => {
    const items = products.filter((p) => p.category === cat);
    return {
      name: cat,
      count: items.length,
      totalStock: items.reduce((s, p) => s + p.stock, 0),
      value: items.reduce((s, p) => s + p.price * p.stock, 0),
      Icon: iconMap[cat] || Smartphone,
    };
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Categories</h1>
        <p className="text-sm text-muted-foreground">Overview of all product categories</p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {stats.map((cat, i) => (
          <motion.div
            key={cat.name}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className="group rounded-2xl bg-card p-6 volt-shadow volt-transition hover:-translate-y-1 hover:volt-shadow-hover"
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
              <cat.Icon className="h-6 w-6 text-primary" strokeWidth={2} />
            </div>
            <h3 className="text-lg font-bold text-foreground">{cat.name}</h3>
            <div className="mt-3 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Products</span>
                <span className="font-semibold text-foreground font-mono-tabular">{cat.count}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Total Stock</span>
                <span className="font-semibold text-foreground font-mono-tabular">{cat.totalStock}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Value</span>
                <span className="font-semibold text-primary font-mono-tabular">${cat.value.toLocaleString(undefined, { minimumFractionDigits: 0 })}</span>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Categories;
