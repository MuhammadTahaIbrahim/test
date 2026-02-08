import { Card } from "@/components/ui/card";

export default function TasksAssigned() {
  return (
    <Card className="p-10 text-center">
      <p className="font-medium">You don’t assigned any task</p>
      <p className="text-sm text-muted-foreground mt-1">
        List of tasks you assigned will appear here
      </p>
    </Card>
  );
}
