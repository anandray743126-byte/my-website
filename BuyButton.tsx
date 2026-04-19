import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";

interface Props {
  className?: string;
  size?: "default" | "sm" | "lg";
  label?: string;
}

export function BuyButton({ className, size = "lg", label = "Buy Now @ ₹599" }: Props) {
  const handleClick = () => {
    // Payment gateway integration goes here (Razorpay / Stripe / Paddle).
    // For now, scroll to a checkout anchor / show a toast-like alert.
    const el = document.getElementById("checkout");
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
      alert("Payment gateway will be connected here. Enable Lovable Cloud + Stripe to go live.");
    }
  };

  return (
    <Button
      size={size}
      onClick={handleClick}
      className={`group relative overflow-hidden bg-gradient-to-r from-primary to-accent text-primary-foreground font-bold shadow-[var(--shadow-glow)] hover:scale-[1.02] hover:shadow-[var(--shadow-elegant)] transition-all duration-300 ${className ?? ""}`}
    >
      <span className="absolute inset-0 shimmer opacity-60" />
      <ShoppingCart className="mr-2 h-5 w-5 relative z-10" />
      <span className="relative z-10">{label}</span>
    </Button>
  );
}
