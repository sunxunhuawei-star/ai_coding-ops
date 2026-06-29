import type { EChartsOption } from "echarts";
import type { TrendPoint } from "./types";

const textStyle = {
  fontFamily: "Microsoft YaHei, PingFang SC, Arial, sans-serif",
  color: "#172033"
};

export function aiLedArOption(points: TrendPoint[]): EChartsOption {
  return {
    textStyle,
    color: ["#2563eb", "#0f766e"],
    tooltip: { trigger: "axis" },
    legend: { top: 0, right: 0, data: ["每日使用 AI 交付 AR 数", "交付 AR 比例"] },
    grid: { left: 54, right: 48, top: 44, bottom: 36 },
    xAxis: { type: "category", data: points.map((item) => item.date), axisTick: { show: false } },
    yAxis: [
      { type: "value", name: "AR 数", min: 0, max: 80, splitLine: { lineStyle: { color: "#e5ecf5" } } },
      { type: "value", name: "%", min: 0, max: 25, splitLine: { show: false } }
    ],
    series: [
      {
        name: "每日使用 AI 交付 AR 数",
        type: "bar",
        barWidth: 22,
        data: points.map((item) => item.arCount),
        label: { show: true, position: "top", color: "#172033", fontWeight: 700 },
        itemStyle: { borderRadius: [5, 5, 0, 0] }
      },
      {
        name: "交付 AR 比例",
        type: "line",
        yAxisIndex: 1,
        smooth: true,
        symbolSize: 8,
        data: points.map((item) => item.arRatio),
        label: { show: true, formatter: "{c}%", color: "#0f766e" },
        lineStyle: { width: 3 }
      }
    ]
  };
}

export function compactTrendOption(points: TrendPoint[], key: "arCount" | "arRatio", name: string): EChartsOption {
  return {
    textStyle,
    tooltip: { trigger: "axis" },
    grid: { left: 42, right: 18, top: 26, bottom: 30 },
    xAxis: { type: "category", data: points.map((item) => item.date), axisTick: { show: false } },
    yAxis: { type: "value", splitLine: { lineStyle: { color: "#e8edf5" } } },
    series: [
      {
        name,
        type: "line",
        smooth: true,
        areaStyle: { color: "rgba(37, 99, 235, .1)" },
        lineStyle: { width: 3, color: "#2563eb" },
        itemStyle: { color: "#2563eb" },
        data: points.map((item) => item[key])
      }
    ]
  };
}
