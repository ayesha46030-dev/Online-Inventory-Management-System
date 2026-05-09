import { useInventory } from "@/context/InventoryContext";
import { LOW_STOCK_THRESHOLD } from "@/data/products";
import { motion } from "framer-motion";
import { AlertTriangle, Plus } from "lucide-react";

const Alerts = () => {
  const { products, updateProduct } = useInventory();
  const lowStock = products.filter((p) => p.stock <= LOW_STOCK_THRESHOLD);

  const handleRestock = (id: string) => {
    updateProduct(id, { stock: 25 });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-foreground">Low Stock Alerts</h1>
        <p className="text-sm text-muted-foreground">{lowStock.length} product(s) below {LOW_STOCK_THRESHOLD} units</p>
      </div>

      {lowStock.length === 0 ? (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="rounded-2xl bg-card p-12 text-center volt-shadow">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
            <AlertTriangle className="h-8 w-8 text-primary" />
          </div>
          <p className="text-lg font-semibold text-foreground">All stocked up! 🎉</p>
          <p className="mt-1 text-sm text-muted-foreground">No products are running low right now.</p>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {lowStock.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, x: -16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className="flex items-center gap-4 rounded-2xl bg-card p-4 volt-shadow sm:p-5"
            >
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-muted">
                <img src={p.image} alt={p.name} className="h-full w-full object-contain p-2" />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate font-semibold text-foreground">{p.name}</h3>
                <p className="text-sm text-muted-foreground">{p.category} · SKU: {p.sku}</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-2xl font-bold text-secondary font-mono-tabular animate-pulse-glow">{p.stock}</p>
                  <p className="text-xs text-muted-foreground">remaining</p>
                </div>
                <button
                  onClick={() => handleRestock(p.id)}
                  className="flex items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground volt-transition hover:bg-primary/90"
                >
                  <Plus className="h-4 w-4" /> Restock
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Alerts;
