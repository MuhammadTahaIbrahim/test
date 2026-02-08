import { Card } from "@/components/ui/card";

export default function UpdateCard() {
  return (
    <Card className="overflow-hidden">
      <div className="h-36 bg-muted" />
      <div className="p-4">
        <h3 className="font-semibold text-sm">
          Universe get attention of all the scientists! Why?
        </h3>
        <p className="text-xs text-muted-foreground mt-1">
          10 Questions • 12:14
        </p>
      </div>
    </Card>
  );
}
