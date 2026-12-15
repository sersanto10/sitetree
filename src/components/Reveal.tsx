import { cn } from "@/lib/utils";

interface IRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

export function Reveal({ children, className }: IRevealProps) {
  return <div className={cn("opacity-100", className)}>{children}</div>;
}
