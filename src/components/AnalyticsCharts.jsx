import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const PRIORITY_COLORS = {
  Critical: "#b91c1c",
  High: "#ea580c",
  Medium: "#ca8a04",
  Low: "#475569",
};

function AnalyticsCharts({ trend = [], priorityBreakdown = {} }) {
  const priorityData = ["Critical", "High", "Medium", "Low"].map((name) => ({
    name,
    value: Number(priorityBreakdown[name] || 0),
  }));

  const hasTrendData = trend.length > 0;
  const hasPriorityData = priorityData.some((item) => item.value > 0);

  return (
    <>
      <div className="card analytics-card">
        <h2>Bug Trend</h2>
        <p className="muted-text">Reported vs resolved bugs by week</p>

        <div className="analytics-chart-wrap">
          {hasTrendData ? (
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend} margin={{ top: 16, right: 12, left: 0, bottom: 8 }}>
                <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" />
                <XAxis dataKey="period" tick={{ fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Legend />
                <Bar dataKey="reported" fill="#334155" radius={[4, 4, 0, 0]} />
                <Bar dataKey="resolved" fill="#0f766e" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">No trend data available yet.</div>
          )}
        </div>
      </div>

      <div className="card analytics-card">
        <h2>Priority Breakdown</h2>
        <p className="muted-text">Distribution of bugs by priority</p>

        <div className="analytics-chart-wrap">
          {hasPriorityData ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={70}
                  outerRadius={108}
                  paddingAngle={3}
                >
                  {priorityData.map((entry) => (
                    <Cell key={entry.name} fill={PRIORITY_COLORS[entry.name]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">No priority data available yet.</div>
          )}
        </div>
      </div>
    </>
  );
}

export default AnalyticsCharts;
