import { Home, Compass, FileText, Users, ShoppingCart } from "lucide-react";

const menu = [
  { label: "Dashboard", icon: Home },
  { label: "Discover", icon: Compass },
  { label: "Quizzes", icon: FileText },
  { label: "My School", icon: Users },
  { label: "Orders", icon: ShoppingCart },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-black text-white p-5 space-y-6">
      <h1 className="text-2xl font-bold text-orange-500">Learn Bright</h1>

      {menu.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-3 p-2 rounded-lg hover:bg-white/10 cursor-pointer"
        >
          <item.icon size={18} />
          {item.label}
        </div>
      ))}
    </aside>
  );
}
