import { StatCard, StatCardGroup } from './Component';
export default function Preview() {
  return (
    <div className="w-full max-w-xl">
      <StatCardGroup>
        <StatCard size="lg" label="Quoted this week" value={120250} format="currency" delta={{ value: 0.149, label: "vs last week" }} trend={[18400, 22950, 14100, 31200, 27600, 4200, 1800]} />
        <StatCard size="lg" label="Days to quote" value={2} unit="days" delta={{ value: -0.33, label: "vs last week" }} goodDirection="down" trend={[4, 3, 3, 2, 3, 2, 2]} />
        <StatCard size="lg" label="Below MAP" value={4} delta={{ value: 2, format: "number", label: "since Monday" }} goodDirection="down" trend={[1, 1, 2, 2, 3, 4, 4]} />
      </StatCardGroup>
    </div>
  );
}
