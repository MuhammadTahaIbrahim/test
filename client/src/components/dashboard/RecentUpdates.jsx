import UpdateCard from "./UpdateCard";

export default function RecentUpdates() {
  return (
    <div>
      <div className="flex justify-between mb-4">
        <h2 className="text-lg font-semibold">Recent Update</h2>
        <span className="text-sm text-orange-500 cursor-pointer">See All</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <UpdateCard />
        <UpdateCard />
        <UpdateCard />
      </div>
    </div>
  );
}
