import { useState } from "react";
import { useInventory } from "@/context/InventoryContext";
import { Product, categories } from "@/data/products";
import ProductCard from "@/components/ProductCard";
import AddProductDialog from "@/components/AddProductDialog";
import { Plus, Search } from "lucide-react";
import { motion } from "framer-motion";

const Products = () => {
  const { products, deleteProduct } = useInventory();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState<string>("All");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editProduct, setEditProduct] = useState<Product | null>(null);

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === "All" || p.category === catFilter;
    return matchSearch && matchCat;
  });

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Product Catalog</h1>
          <p className="text-sm text-muted-foreground">{products.length} products in inventory</p>
        </div>
        <button
          onClick={() => { setEditProduct(null); setDialogOpen(true); }}
          className="inline-flex items-center gap-2 rounded-xl bg-secondary px-6 py-3 font-semibold text-secondary-foreground volt-transition hover:scale-105"
        >
          <Plus className="h-4 w-4" /> Add Product
        </button>
      </motion.div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full rounded-xl border border-border bg-card py-2.5 pl-10 pr-4 text-sm text-foreground outline-none placeholder:text-muted-foreground focus:ring-2 focus:ring-primary/30"
          />
        </div>
        <div className="flex flex-wrap gap-2">
          {["All", ...categories].map((c) => (
            <button
              key={c}
              onClick={() => setCatFilter(c)}
              className={`rounded-lg px-3 py-2 text-xs font-medium volt-transition ${catFilter === c ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl bg-card p-12 text-center volt-shadow">
          <p className="text-lg font-semibold text-foreground">No products found</p>
          <p className="mt-1 text-sm text-muted-foreground">Try adjusting your search or filters.</p>
        </div>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filtered.map((p) => (
            <ProductCard
              key={p.id}
              product={p}
              onEdit={(prod) => { setEditProduct(prod); setDialogOpen(true); }}
              onDelete={deleteProduct}
            />
          ))}
        </div>
      )}

      <AddProductDialog open={dialogOpen} onOpenChange={setDialogOpen} editProduct={editProduct} />
    </div>
  );
};

export default Products;
