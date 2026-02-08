import { Card } from "@/components/ui/card";

export default function ClassesSection() {
  return (
    <Card className="p-8 text-center">
      <p className="font-medium">There’s no Classes in your School</p>
      <p className="text-sm text-muted-foreground mt-1">
        List of classes you’ve created will appear here
      </p>
    </Card>
  );
}
