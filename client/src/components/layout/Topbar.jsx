import { Input } from "@/components/ui/input";
import { Bell } from "lucide-react";

export default function Topbar() {
  return (
    <header className="h-16 bg-white flex items-center justify-between px-6 border-b">
      <Input
        placeholder="Add search term or a youtube link..."
        className="max-w-md"
      />

      <div className="flex items-center gap-4">
        <Bell className="text-muted-foreground" />
        <div className="flex items-center gap-2">
          <img
            src="https://i.pravatar.cc/40"
            className="w-8 h-8 rounded-full"
          />
          <div className="text-sm">
            <p className="font-medium">Jessica J.</p>
            <p className="text-muted-foreground text-xs">Teacher</p>
          </div>
        </div>
      </div>
    </header>
  );
}
