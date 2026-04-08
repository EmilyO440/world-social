import { useState } from "react"
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer
} from "recharts"

const data = {
  Instagram: [
    { metric: "Photos", engagement: 1.7 },
    { metric: "Reels", engagement: 4.2 },
    { metric: "Carousels", engagement: 3.1 },
    { metric: "Stories", engagement: 2.4 },
    { metric: "Videos", engagement: 2.9 },
  ],
  TikTok: [
    { metric: "Short Video", engagement: 5.8 },
    { metric: "Duets", engagement: 4.1 },
    { metric: "Trends", engagement: 6.2 },
    { metric: "Educational", engagement: 4.8 },
    { metric: "POV", engagement: 5.1 },
  ],
  YouTube: [
    { metric: "Shorts", engagement: 3.9 },
    { metric: "Tutorials", engagement: 2.8 },
    { metric: "Vlogs", engagement: 2.1 },
    { metric: "Reviews", engagement: 2.5 },
    { metric: "Livestreams", engagement: 3.2 },
  ],
  LinkedIn: [
    { metric: "Articles", engagement: 2.0 },
    { metric: "Posts", engagement: 1.8 },
    { metric: "Videos", engagement: 2.9 },
    { metric: "Polls", engagement: 3.4 },
    { metric: "Documents", engagement: 2.6 },
  ],
}

const colors = {
  Instagram: "#E1306C",
  TikTok: "#69C9D0",
  YouTube: "#FF0000",
  LinkedIn: "#0077B5",
}

export default function App() {
  const [active, setActive] = useState("Instagram")

  return (
    <div style={{
      backgroundColor: "#0f0f0f",
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "sans-serif",
      color: "#fff"
    }}>
      <h1 style={{ textAlign: "center", fontSize: "1.6rem", marginBottom: "8px" }}>
        Social Media Engagement by Content Type
      </h1>
      <p style={{ textAlign: "center", color: "#888", marginBottom: "32px", fontSize: "0.9rem" }}>
        Average engagement rate (%) by platform and content format — 2026
      </p>

      {/* Platform Toggles */}
      <div style={{ display: "flex", justifyContent: "center", gap: "12px", marginBottom: "40px", flexWrap: "wrap" }}>
        {Object.keys(data).map((platform) => (
          <button
            key={platform}
            onClick={() => setActive(platform)}
            style={{
              padding: "8px 20px",
              borderRadius: "20px",
              border: `2px solid ${colors[platform]}`,
              backgroundColor: active === platform ? colors[platform] : "transparent",
              color: active === platform ? "#fff" : colors[platform],
              cursor: "pointer",
              fontWeight: "600",
              fontSize: "0.9rem",
              transition: "all 0.2s"
            }}
          >
            {platform}
          </button>
        ))}
      </div>

      {/* Chart */}
      <ResponsiveContainer width="100%" height={400}>
        <BarChart
          data={data[active]}
          margin={{ top: 10, right: 30, left: 0, bottom: 10 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#222" />
          <XAxis dataKey="metric" stroke="#888" tick={{ fill: "#aaa" }} />
          <YAxis stroke="#888" tick={{ fill: "#aaa" }} unit="%" />
          <Tooltip
            contentStyle={{ backgroundColor: "#1a1a1a", border: `1px solid ${colors[active]}`, borderRadius: "8px" }}
            labelStyle={{ color: "#fff" }}
            formatter={(value) => [`${value}%`, "Engagement Rate"]}
          />
          <Bar
            dataKey="engagement"
            fill={colors[active]}
            radius={[4, 4, 0, 0]}
          />
        </BarChart>
      </ResponsiveContainer>

      <p style={{ textAlign: "center", color: "#555", fontSize: "0.75rem", marginTop: "24px" }}>
        Data based on industry averages. Built with React + Recharts.
      </p>
    </div>
  )
}