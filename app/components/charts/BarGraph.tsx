import React from 'react';
import { Text, View } from 'react-native';
import Svg, { G, Line, Rect, Text as SvgText } from 'react-native-svg';

export default function QuotationBarGraph() {

  const title = "Monthly Performance";
  const percentage = 76;
  const subtitle = "Completion";
  const height = 240;
  const showAxis = true;
  const showValues = true;

  const data = [
    { label: "Jan", value: 40, maxValue: 60 },
    { label: "Feb", value: 55, maxValue: 65 },
    { label: "Mar", value: 60, maxValue: 60 },
    { label: "Apr", value: 72, maxValue: 80 },
    { label: "May", value: 76, maxValue: 80, color: "#10B981" },
  ];

  const maxValue = Math.max(...data.map(item => item.maxValue || item.value), 1);

  const barWidth = 30;
  const barSpacing = 20;
  const chartPadding = 20;
  const xAxisHeight = showAxis ? 30 : 10;
  const yAxisWidth = showAxis ? 40 : 10;
  const topPadding = showValues ? 30 : 10;

  const totalWidth =
    yAxisWidth +
    (barWidth + barSpacing) * data.length -
    barSpacing +
    chartPadding * 2;

  return (
    <View className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-4">

      {/* Header */}
      <View>
        <Text className="text-gray-500 text-base mb-2">{title}</Text>
        <View className="flex-row items-baseline gap-2">
          <Text className="text-5xl font-bold text-gray-900">{percentage}%</Text>
          <Text className="text-gray-400 text-base">{subtitle}</Text>
        </View>
      </View>

      {/* Graph */}
      <View className="items-center">
        <Svg height={height} width="100%" viewBox={`0 0 ${totalWidth} ${height}`}>

          {/* Axis */}
          {showAxis && (
            <G>
              <Line
                x1={yAxisWidth}
                y1={topPadding}
                x2={yAxisWidth}
                y2={height - xAxisHeight}
                stroke="#E5E7EB"
                strokeWidth={1}
              />

              {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
                const y = topPadding + (height - topPadding - xAxisHeight) * (1 - ratio);
                const value = Math.round(maxValue * ratio);
                return (
                  <G key={i}>
                    <Line
                      x1={yAxisWidth}
                      y1={y}
                      x2={totalWidth - chartPadding}
                      y2={y}
                      stroke="#F3F4F6"
                      strokeWidth={1}
                    />
                    <SvgText
                      x={yAxisWidth - 10}
                      y={y + 4}
                      fontSize={10}
                      fill="#9CA3AF"
                      textAnchor="end"
                    >
                      {value}
                    </SvgText>
                  </G>
                );
              })}
            </G>
          )}

          {/* Bars */}
          <G>
            {data.map((item, index) => {
              const barHeight =
                (item.value / maxValue) * (height - topPadding - xAxisHeight);
              const x = yAxisWidth + chartPadding + index * (barWidth + barSpacing);
              const y = height - xAxisHeight - barHeight;

              const backgroundHeight = item.maxValue
                ? (item.maxValue / maxValue) * (height - topPadding - xAxisHeight)
                : barHeight;

              const backgroundY = height - xAxisHeight - backgroundHeight;

              const barColor =
                item.color || (index === data.length - 1 ? "#10B981" : "#86EFAC");

              return (
                <G key={index}>
                  {item.maxValue && (
                    <Rect
                      x={x}
                      y={backgroundY}
                      width={barWidth}
                      height={backgroundHeight}
                      fill="#F3F4F6"
                      rx={4}
                      ry={4}
                    />
                  )}

                  <Rect
                    x={x}
                    y={y}
                    width={barWidth}
                    height={barHeight}
                    fill={barColor}
                    rx={4}
                    ry={4}
                  />

                  {showValues && (
                    <SvgText
                      x={x + barWidth / 2}
                      y={y - 8}
                      fontSize={10}
                      fill="#6B7280"
                      textAnchor="middle"
                    >
                      {item.value}
                    </SvgText>
                  )}

                  <SvgText
                    x={x + barWidth / 2}
                    y={height - 5}
                    fontSize={12}
                    fill={index === data.length - 1 ? "#10B981" : "#9CA3AF"}
                    textAnchor="middle"
                    fontWeight={index === data.length - 1 ? "600" : "400"}
                  >
                    {item.label}
                  </SvgText>
                </G>
              );
            })}
          </G>
        </Svg>
      </View>
    </View>
  );
}
