export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">Requests</div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">Token Usage</div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">Active Agents</div>
      <div className="bg-white dark:bg-slate-800 p-6 rounded-lg shadow">Workflow Status</div>
    </div>
  );
}
