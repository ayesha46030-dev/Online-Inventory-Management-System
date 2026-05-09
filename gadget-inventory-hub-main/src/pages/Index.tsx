import { Package, AlertTriangle, Grid3X3, DollarSign, Plus } from "lucide-react";
import { motion } from "framer-motion";
import { useInventory } from "@/context/InventoryContext";
import { LOW_STOCK_THRESHOLD } from "@/data/products";
import StatCard from "@/components/StatCard";
import ProductCard from "@/components/ProductCard";
import CategoryChart from "@/components/CategoryChart";
import AddProductDialog from "@/components/AddProductDialog";
import { useState } from "react";
import { Product } from "@/data/products";
import heroImg from "@/assets/hero-gadgets.png";

const Index = () => {
  const { products, deleteProduct } = useInventory();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const lowStock = products.filter((p) => p.stock <= LOW_STOCK_THRESHOLD);
  const totalValue = products.reduce((s, p) => s + p.price * p.stock, 0);
  const uniqueCategories = new Set(products.map((p) => p.category)).size;

  return (
    <div className="space-y-8">
      {/* Hero */}
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl bg-card p-8 volt-shadow sm:p-12"
      >
        <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
          <div>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl">
              Track Your{" "}
              <span className="text-primary">Electronics</span>
              <br />
              Stock Effortlessly.
            </h1>
            <p className="mt-4 max-w-md text-lg text-muted-foreground">
              Manage inventory, prevent shortages, and stay organized with Volt's visual-first engine.
            </p>
            <button
              onClick={() => { setEditProduct(null); setDialogOpen(true); }}
              className="mt-8 inline-flex items-center gap-2 rounded-xl bg-secondary px-8 py-4 font-bold text-secondary-foreground volt-transition hover:scale-105"
            >
              <Plus className="h-5 w-5" /> Add New Product
            </button>
          </div>
          <div className="relative hidden lg:block">
            <img src={heroImg} alt="Electronics gadgets collection" className="relative z-10 w-full drop-shadow-2xl" />
            <div className="absolute inset-0 rounded-full bg-primary/5 blur-3xl" />
          </div>
        </div>
      </motion.section>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard title="Total Products" value={products.length.toString()} icon={Package} />
        <StatCard title="Low Stock Items" value={lowStock.length.toString()} icon={AlertTriangle} accent="orange" subtitle={lowStock.length > 0 ? "Needs attention" : "All good"} />
        <StatCard title="Categories" value={uniqueCategories.toString()} icon={Grid3X3} />
        <StatCard title="Inventory Value" value={`$${totalValue.toLocaleString(undefined, { minimumFractionDigits: 0, maximumFractionDigits: 0 })}`} icon={DollarSign} />
      </div>

      {/* Chart */}
      <CategoryChart />

      {/* Recent Products */}
      <div>
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold text-foreground">Recent Products</h2>
          <a href="/products" className="text-sm font-medium text-primary hover:underline">View all →</a>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.slice(0, 4).map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onEdit={(prod) => { setEditProduct(prod); setDialogOpen(true); }}
              onDelete={deleteProduct}
            />
          ))}
        </div>
      </div>

      <AddProductDialog open={dialogOpen} onOpenChange={setDialogOpen} editProduct={editProduct} />
    </div>
  );
};

export default Index;
