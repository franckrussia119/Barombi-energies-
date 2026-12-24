import { Fuel, Sun, Flame, Zap, Wind, BarChart3, Award, Coins, Wrench, Leaf, Globe, Handshake, Target, Eye, Users, TrendingUp, LineChart, ShieldCheck, Truck, Factory, BatteryCharging, Droplet, type LucideIcon } from 'lucide-react'

const ICONS: Record<string, LucideIcon> = {
  fuel: Fuel, sun: Sun, flame: Flame, zap: Zap, wind: Wind, chart: BarChart3, award: Award, coins: Coins, wrench: Wrench, leaf: Leaf,
  globe: Globe, handshake: Handshake, target: Target, eye: Eye, users: Users, trending: TrendingUp, line: LineChart, shield: ShieldCheck,
  truck: Truck, factory: Factory, battery: BatteryCharging, droplet: Droplet,
}

// Icon chosen by name in the admin page (falls back to a lightning bolt).
export default function Icon({ name, size = 22 }: { name: string; size?: number }) {
  const I = ICONS[name?.trim().toLowerCase()] || Zap
  return <I size={size} aria-hidden />
}
