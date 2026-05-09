import { LucideIcon } from "lucide-react";
import { motion } from "framer-motion";

interface StatCardProps {
  title: string;
  value: string;
  icon: LucideIcon;
  accent?: "teal" | "orange";
  subtitle?: string;
}

const StatCard = ({ title, value, icon: Icon, accent = "teal", subtitle }: StatCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 16 }}
    animate={{ opacity: 1, y: 0 }}
    className="group rounded-2xl bg-card p-5 volt-shadow volt-transition hover:volt-shadow-hover"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-muted-foreground">{title}</p>
        <p className={`mt-2 text-3xl font-bold tracking-tight font-mono-tabular ${accent === "orange" ? "text-secondary" : "text-foreground"}`}>
          {value}
        </p>
        {subtitle && <p className="mt-1 text-xs text-muted-foreground">{subtitle}</p>}
      </div>
      <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${accent === "orange" ? "bg-secondary/10" : "bg-primary/10"}`}>
        <Icon className={`h-5 w-5 ${accent === "orange" ? "text-secondary" : "text-primary"}`} strokeWidth={2} />
      </div>
    </div>
  </motion.div>
);

export default StatCard;
