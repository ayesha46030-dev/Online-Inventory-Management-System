import { motion } from "framer-motion";
import { Store, Bell, Palette, Shield } from "lucide-react";

const SettingsPage = () => (
  <div className="space-y-6">
    <div>
      <h1 className="text-2xl font-bold text-foreground">Settings</h1>
      <p className="text-sm text-muted-foreground">Configure your Volt workspace</p>
    </div>

    <div className="grid gap-6 sm:grid-cols-2">
      {[
        { icon: Store, title: "Store Profile", desc: "Business name, address, and contact info" },
        { icon: Bell, title: "Notifications", desc: "Low stock alerts, email reports, push notifications" },
        { icon: Palette, title: "Appearance", desc: "Theme, display density, and layout preferences" },
        { icon: Shield, title: "Security", desc: "Password, two-factor authentication, sessions" },
      ].map(({ icon: Icon, title, desc }, i) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.05 }}
          className="group cursor-pointer rounded-2xl bg-card p-6 volt-shadow volt-transition hover:-translate-y-1 hover:volt-shadow-hover"
        >
          <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
            <Icon className="h-5 w-5 text-primary" strokeWidth={2} />
          </div>
          <h3 className="font-semibold text-foreground">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
        </motion.div>
      ))}
    </div>

    <div className="rounded-2xl bg-card p-6 volt-shadow">
      <h3 className="font-semibold text-foreground">About Volt</h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Volt Inventory v1.0 — A visual-first inventory engine for boutique electronics retailers. Your shelves, digitized.
      </p>
    </div>
  </div>
);

export default SettingsPage;
