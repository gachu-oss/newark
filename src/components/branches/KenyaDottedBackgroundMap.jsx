import React, { useMemo, useId } from 'react';
import {
  DEFAULT_KENYA_DOT_PATH,
  latLngToMapCoords,
} from '../../data/kenyaCountyPaths';
import { BRANCHES } from '../../data/siteData';

/**
 * Editorial whole-circle dotted silhouette map of Kenya.
 * Renders as a clean light-grey architectural watermark with soft edge fades
 * and subtle regional dot highlights on hover.
 */
export default function KenyaDottedBackgroundMap({
  hoveredRegion = null,
  className = '',
}) {
  const uid = useId().replace(/:/g, '');
  const dotPath = DEFAULT_KENYA_DOT_PATH;

  const branchNodes = useMemo(() => {
    return BRANCHES.map((branch) => {
      const coords = latLngToMapCoords(branch.lat, branch.lng);
      return {
        id: branch.id,
        region: branch.region,
        isHQ: Boolean(branch.isHQ),
        x: coords.x,
        y: coords.y,
      };
    });
  }, []);

  const maskVId = `kenya-mask-v-${uid}`;
  const maskHId = `kenya-mask-h-${uid}`;
  const gradVId = `kenya-grad-v-${uid}`;
  const gradHId = `kenya-grad-h-${uid}`;

  return (
    <div className={`relative select-none pointer-events-none ${className}`} aria-hidden="true">
      <svg
        viewBox="-4 -4 466 588"
        preserveAspectRatio="xMaxYMid meet"
        className="w-full h-auto md:w-auto md:h-full"
      >
        <defs>
          <linearGradient id={gradVId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="84%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.45" />
          </linearGradient>
          <linearGradient id={gradHId} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.7" />
            <stop offset="18%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="1" />
          </linearGradient>
          <mask id={maskVId}>
            <rect x="-8" y="-8" width="476" height="600" fill={`url(#${gradVId})`} />
          </mask>
          <mask id={maskHId}>
            <rect x="-8" y="-8" width="476" height="600" fill={`url(#${gradHId})`} />
          </mask>
        </defs>

        <g mask={`url(#${maskVId})`}>
          <g mask={`url(#${maskHId})`}>
            {/* Pure whole-circle dot matrix silhouette of Kenya */}
            <path d={dotPath} fill="#dce3ec" />

            {/* Subtle region highlights when hovering a region hub in the editorial row */}
            {hoveredRegion &&
              branchNodes
                .filter((b) => b.region === hoveredRegion)
                .map((b) => (
                  <circle
                    key={`bg-${b.id}`}
                    cx={b.x}
                    cy={b.y}
                    r={b.isHQ ? 4.2 : 3.1}
                    fill={b.isHQ ? '#0a1d3f' : '#d2b41e'}
                    fillOpacity="0.85"
                    stroke="#ffffff"
                    strokeWidth="1.2"
                  />
                ))}
          </g>
        </g>
      </svg>
    </div>
  );
}
