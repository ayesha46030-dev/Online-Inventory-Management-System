import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { categories, Product } from "@/data/products";
import { useInventory } from "@/context/InventoryContext";
import { Plus } from "lucide-react";
import earbudsImg from "@/assets/product-earbuds.png";

interface AddProductDialogProps {
  editProduct?: Product | null;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
}

const AddProductDialog = ({ editProduct, open, onOpenChange, trigger }: AddProductDialogProps) => {
  const { addProduct, updateProduct } = useInventory();
  const [name, setName] = useState(editProduct?.name || "");
  const [category, setCategory] = useState(editProduct?.category || "");
  const [price, setPrice] = useState(editProduct?.price?.toString() || "");
  const [stock, setStock] = useState(editProduct?.stock?.toString() || "");
  const [sku, setSku] = useState(editProduct?.sku || "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      name,
      category,
      price: parseFloat(price) || 0,
      stock: parseInt(stock) || 0,
      sku,
      image: editProduct?.image || earbudsImg,
    };
    if (editProduct) {
      updateProduct(editProduct.id, data);
    } else {
      addProduct(data);
    }
    onOpenChange?.(false);
    setName(""); setCategory(""); setPrice(""); setStock(""); setSku("");
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {trigger && <DialogTrigger asChild>{trigger}</DialogTrigger>}
      <DialogContent className="rounded-2xl border-border bg-card sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-foreground">{editProduct ? "Edit Product" : "Add New Product"}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="mt-2 space-y-4">
          <div>
            <Label className="text-muted-foreground">Product Name</Label>
            <Input value={name} onChange={(e) => setName(e.target.value)} required className="mt-1" placeholder="e.g. Nova Pro Headphones" />
          </div>
          <div>
            <Label className="text-muted-foreground">Category</Label>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="mt-1"><SelectValue placeholder="Select category" /></SelectTrigger>
              <SelectContent>{categories.map((c) => <SelectItem key={c} value={c}>{c}</SelectItem>)}</SelectContent>
            </Select>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-muted-foreground">Price ($)</Label>
              <Input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required className="mt-1" />
            </div>
            <div>
              <Label className="text-muted-foreground">Stock Qty</Label>
              <Input type="number" value={stock} onChange={(e) => setStock(e.target.value)} required className="mt-1" />
            </div>
          </div>
          <div>
            <Label className="text-muted-foreground">SKU</Label>
            <Input value={sku} onChange={(e) => setSku(e.target.value)} className="mt-1" placeholder="e.g. HP-003" />
          </div>
          <Button type="submit" className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Plus className="mr-2 h-4 w-4" />{editProduct ? "Update Product" : "Add Product"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
};

export default AddProductDialog;
