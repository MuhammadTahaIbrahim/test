import { Card } from "@/components/ui/card";

export default function StudentsSection() {
  return (
    <Card className="p-8 text-center">
      <p className="font-medium">There’s no students in your School</p>
      <p className="text-sm text-muted-foreground mt-1">
        List of students you’ve added will appear here
      </p>
    </Card>
  );
}
