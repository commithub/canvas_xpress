export const simpleData = {
  y: {
    vars: ["Sales", "Marketing", "Development"],
    smps: ["Jan", "Feb", "Mar", "Apr"],
    data: [
      [100, 120, 140, 160],
      [80, 90, 100, 110],
      [150, 170, 190, 210]
    ]
  }
};

export const simpleConfig = {
  graphType: "Bar",
  title: "Simple Bar Chart",
  xAxis: ["Jan", "Feb", "Mar", "Apr"],
  xAxisTitle: "Month",
  yAxisTitle: "Value",
  colors: ["#FF6B6B", "#4ECDC4", "#45B7D1"],
  showLegend: true,
  graphOrientation: "vertical"
};
