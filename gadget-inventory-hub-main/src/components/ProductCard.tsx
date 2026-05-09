import { Product, LOW_STOCK_THRESHOLD } from "@/data/products";
import { Pencil, Trash2 } from "lucide-react";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: Product;
  onEdit?: (product: Product) => void;
  onDelete?: (id: string) => void;
}

const ProductCard = ({ product, onEdit, onDelete }: ProductCardProps) => {
  const isLow = product.stock <= LOW_STOCK_THRESHOLD;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative overflow-hidden rounded-2xl bg-card volt-shadow volt-transition hover:-translate-y-1 hover:volt-shadow-hover"
    >
      {/* Image */}
      <div className="relative aspect-[4/5] overflow-hidden bg-muted">
        <img src={product.image} alt={product.name} className="h-full w-full object-contain p-6" />
        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center gap-2 bg-foreground/40 opacity-0 backdrop-blur-sm volt-transition group-hover:opacity-100">
          {onEdit && (
            <button onClick={() => onEdit(product)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-foreground volt-transition hover:bg-primary hover:text-primary-foreground">
              <Pencil className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
          {onDelete && (
            <button onClick={() => onDelete(product.id)} className="flex h-10 w-10 items-center justify-center rounded-xl bg-card text-foreground volt-transition hover:bg-destructive hover:text-destructive-foreground">
              <Trash2 className="h-4 w-4" strokeWidth={2} />
            </button>
          )}
        </div>
      </div>

      {/* Info */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <h3 className="truncate text-sm font-semibold text-foreground">{product.name}</h3>
            <p className="mt-0.5 text-xs text-muted-foreground">{product.category}</p>
          </div>
          <span className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${isLow ? "bg-secondary/10 text-secondary" : "bg-primary/10 text-primary"}`}>
            {isLow ? "Low Stock" : "In Stock"}
          </span>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-lg font-bold text-primary font-mono-tabular">${product.price.toFixed(2)}</span>
          <span className="text-sm text-muted-foreground font-mono-tabular">{product.stock} units</span>
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
