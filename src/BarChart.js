import React from 'react';
import CanvasXpressReact from "canvasxpress-react";
import { simpleData, simpleConfig } from './mockData';

const BarChart = () => {
  return (
    <div>
      <CanvasXpressReact
        target="canvas"
        data={simpleData}
        config={simpleConfig}
        width={700}
        height={500}
      />
    </div>
  );
};

export default BarChart;
