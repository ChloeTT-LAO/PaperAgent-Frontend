// VegaChart component for rendering Vega-Lite visualizations
import { useEffect, useRef } from 'react';
import embed from 'vega-embed';
import type { VegaLiteSpec } from '../types';

interface VegaChartProps {
  spec: VegaLiteSpec;
  description?: string;
}

export default function VegaChart({ spec, description }: VegaChartProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (containerRef.current && spec) {
      // Clear previous chart
      containerRef.current.innerHTML = '';

      // Embed new chart
      embed(containerRef.current, spec, {
        actions: {
          export: true,
          source: false,
          compiled: false,
          editor: false,
        },
        renderer: 'svg',
      }).catch((error) => {
        console.error('Error rendering Vega chart:', error);
        if (containerRef.current) {
          containerRef.current.innerHTML = `
            <div class="text-red-500 p-4">
              Error rendering visualization: ${error.message}
            </div>
          `;
        }
      });
    }
  }, [spec]);

  return (
    <div className="vega-chart-container">
      {description && (
        <p className="text-sm text-gray-600 mb-2 italic">{description}</p>
      )}
      <div 
        ref={containerRef} 
        className="vega-chart bg-white rounded-lg shadow-sm p-4"
      />
    </div>
  );
}
