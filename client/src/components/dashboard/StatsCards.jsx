import { Card } from "@/components/ui/card";

const stats = [
  { label: "Students", value: 0 },
  { label: "Videos", value: 0 },
  { label: "Quizzes", value: 0 },
  { label: "Tasks", value: 0 },
];

export default function StatsCards() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
      {stats.map((item) => (
        <Card key={item.label} className="p-4 flex items-center gap-4">
          <div>
            <p className="text-xl font-bold">{item.value}</p>
            <p className="text-muted-foreground text-sm">{item.label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
