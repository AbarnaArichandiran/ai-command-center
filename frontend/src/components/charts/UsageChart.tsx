import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
const data = [{name: 'Mon', tokens: 400}, {name: 'Tue', tokens: 300}];
export default function UsageChart() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}><XAxis dataKey="name"/><YAxis/><Tooltip/><Line type="monotone" dataKey="tokens" stroke="#8884d8" /></LineChart>
    </ResponsiveContainer>
  );
}
