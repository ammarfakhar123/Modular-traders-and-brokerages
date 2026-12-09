import React from 'react';

export default function PakistanRiceMap({ activeBeltId, onSelectBelt }) {
  // Official Provincial Boundaries of Pakistan
  const provinces = [
    {
      id: 'PK-GB',
      name: 'Gilgit-Baltistan',
      labelPos: { x: 730, y: 155 },
      fontSize: 18,
      d: 'M654.99,91.94L662.83,92.16L672.44,96.14L677.15,96.45L678.81,92.08L683.95,92.69L692.56,86.56L697.52,86.38L706.02,80.21L718.27,90.5L723.54,85.58L729.77,85.03L734.4,89.03L742.83,89.98L743.9,100.93L745.52,104.13L750.22,101.26L755.67,101.12L762.66,104.65L769.31,110.59L770.02,115.14L774.77,124.06L772.6,128.62L776.31,135.62L770.23,141.55L773.55,148.88L778.17,149.11L784.82,159.46L791.32,160.57L802.52,155.23L803.99,163.63L807.58,165.32L812,170.62L817.11,170.8L822.31,174.89L827.59,175.33L834.25,179.81L840.68,179.65L845.23,183.56L852.14,181.84L860.32,182.82L867.87,181.52L858.01,189.94L832.72,209.53L825.61,210.54L824.56,216.75L818.03,214.67L811.85,217.54L811.53,222.94L808.39,227.96L802.24,228.04L797.76,225.79L793.23,229.44L789.66,229.7L781.55,235.2L777.28,233.15L765.44,239.48L760.62,243.14L740.2,240.24L735.87,235.43L733.27,234.65L735.79,232.05L734.33,224.93L729.75,219.71L726.95,223.57L720.16,226.29L711.49,222.49L707.49,218.92L703.1,218.21L702.32,211.67L697.74,204.52L694.23,204.64L685.55,208.69L677.5,205.15L666.7,199.84L660.78,198.06L657.02,199.08L655.63,188.89L661.13,181.33L659.77,180.17L641.03,176.97L634.2,174.42L626.77,168.43L626.16,160.24L623.06,158.71L618.59,160.54L610.85,159.13L602.94,161.52L598.03,159.78L594.85,156.34L597.62,149.56L595.14,144.3L596.25,137.19L599.7,133.12L612.16,126.19L613.41,121.27L617.74,120.11L623.54,111.56L622.26,107.64L627.85,104.04L632.49,104.79L640.66,102.22L653.62,105.35L659.13,104.15L665.55,105.12L665.16,99.16L656.77,95.02Z',
    },
    {
      id: 'PK-KP',
      name: 'KPK',
      labelPos: { x: 535, y: 255 },
      fontSize: 22,
      d: 'M645.89,273.49L646.22,274.46L638.64,277.36L634.61,284.77L630.29,287L625.44,287.71L615.23,292.43L610.17,290.53L610.61,282.26L607.35,279.6L603.51,283.52L599.75,282.1L596.13,276.47L591.63,274.12L587.97,277.83L581.18,280.07L581.53,288.51L574.14,289.09L568.07,295.14L566.9,303.78L561.37,311.71L555.28,313.91L553.11,320.19L556.06,325.88L553.54,329.72L548.95,329.96L546.25,323.14L537.11,324.16L539.73,335.22L534.63,337.66L530.61,336.46L524.06,342.37L522.75,350.29L525.54,360.8L535.44,365.18L535.15,374.69L530.19,375.91L526.35,381.49L526.31,385.94L522.58,388.4L522.9,391.91L519.36,404.28L513.5,413.6L510.52,416.66L509.65,422.47L511.38,426.36L510.51,431.57L507.37,438.32L500.11,439.01L494.04,437.11L488.59,439.83L485.05,445.77L479.02,447.27L478.12,453.04L476.84,449.16L478.16,440.66L477.92,430.08L469.53,432.33L461.06,426.24L461.35,413.21L462.43,404.12L455.2,397.92L456.72,392.79L449.09,394.04L447.09,397.82L441.2,400.48L431.48,400.85L428.89,388.13L429.3,375.69L427.25,369.32L429.53,364.97L434.65,362.93L438.78,357.02L435.55,350.76L442.3,344.68L440.12,340.02L441.2,335.73L445.19,331.35L451.01,331L455.2,328.73L459.77,330.68L467.32,327.77L469.58,323.47L474.18,324.41L483.64,312.46L476.17,304.23L477.35,297.15L474.05,291.97L466.35,291.13L464.66,286.05L459.56,279.18L461.53,273.86L466.67,273.24L469.99,275.16L487.98,277.55L491.8,279.54L496.56,277.31L505.48,277.89L520.71,271.9L524.68,265.24L523.61,258.57L526.13,252.92L521.25,250.59L517.71,246.53L517.14,240.71L522.39,239.11L523.11,232.74L529.78,228.86L534.2,220.95L543.39,216.25L546.1,211.6L544.8,207.29L552.67,200.01L546.4,193.41L551.74,185.88L549.13,180.88L550.43,177.56L544.27,174.16L546.9,168.89L542.72,164.7L541.96,159.03L537.46,152.55L530.03,148.47L531.15,142.64L540.33,136.4L541.17,133.5L548.55,129.2L552.39,119.96L560.62,124.58L562.44,118.07L567.63,114.05L576.16,112L580.67,108.28L583.53,101.9L595.78,100.37L604.05,95.69L612.64,96.53L623.19,95.01L626.41,93.17L642.26,92.49L650.3,93.71L654.99,91.94L656.77,95.02L665.16,99.16L665.55,105.12L659.13,104.15L653.62,105.35L640.66,102.22L632.49,104.79L627.85,104.04L622.26,107.64L623.54,111.56L617.74,120.11L613.41,121.27L612.16,126.19L599.7,133.12L596.25,137.19L595.14,144.3L597.62,149.56L594.85,156.34L598.03,159.78L602.94,161.52L610.85,159.13L618.59,160.54L623.06,158.71L626.16,160.24L626.77,168.43L634.2,174.42L641.03,176.97L659.77,180.17L661.13,181.33L655.63,188.89L657.02,199.08L660.78,198.06L666.7,199.84L677.5,205.15L674.39,207.32L675.39,211.8L670.15,221.23L662.51,223.76L657.01,226.98L653.79,232.02L652.64,239.96L649.59,238.66L642.48,240.7L640.25,252.97L643.6,258.06Z',
    },
    {
      id: 'PK-BA',
      name: 'Balochistan',
      labelPos: { x: 230, y: 645 },
      fontSize: 26,
      d: 'M431.48,400.85L441.2,400.48L447.09,397.82L449.09,394.04L456.72,392.79L455.2,397.92L462.43,404.12L461.35,413.21L461.06,426.24L469.53,432.33L477.92,430.08L478.16,440.66L476.84,449.16L478.12,453.04L477.48,464.48L474.87,472.3L469.98,474.77L470.05,481.2L464.15,491.51L462.2,499.97L468.59,502.29L464.26,509.53L464.29,513.71L457.8,528.3L452.98,533.57L445.61,537.3L445.69,543.88L443.95,550.06L448.87,552.08L448.31,555.69L453.41,558.38L451.12,569.45L448.1,571.16L441.06,579.8L442.28,586.33L436.36,597.53L431.86,600.05L434.52,605.69L404.08,606.95L395.17,606.24L388.03,607.4L383.19,613.63L377.53,616.25L362.07,628.6L359.31,633.21L345.71,638.85L333.15,640.78L330.92,647.86L326.11,652.93L324.7,657.87L321.97,661.01L321.3,667.84L319.08,675.8L320.62,692.59L319.83,698.61L320.8,704.75L319.96,709.93L321.1,717.28L335.74,743.04L334.53,752.43L334.86,760.23L331.69,768.44L327.33,771.91L320.7,782.38L319.36,790.83L313.91,796.15L313.74,799.68L309.56,804.3L305.65,804.85L297.72,811.59L295.94,811.11L296.75,800.69L298.87,795.72L297.96,792.85L289.77,786.22L291.34,783.27L283.11,772.09L274.65,771.13L268.24,775.32L272.34,777.78L274.82,774.7L278.26,774.38L283.01,781.02L275.4,779.1L265.8,780.27L259.61,782.12L252.98,782.07L244.01,786.32L232.77,783.81L222.7,784.24L217.2,789.27L213.5,788.14L199,787.43L193.24,790.02L192.48,793.69L186.57,790.42L180.14,792.38L171.09,787.97L161.62,786.82L154.67,786.92L145.59,783.82L141.37,784.1L133.46,787.5L131.85,791.7L122.13,793.36L116.33,791.4L107.72,793.81L94.41,791.2L86.71,791.06L80.26,792.08L73.8,796.69L68.62,793.53L61.16,794.42L60.76,800.23L53.52,799.19L49.1,800.76L48.11,804.19L41.78,802.94L45,796.96L36.42,794.63L38.73,788.82L40.45,760.33L45.13,759.25L48.58,735.89L59.5,730.9L63.16,726.64L70.84,728.44L69.93,725.34L72.05,718.95L78.63,716.45L87.52,715.48L96.26,711.62L116.26,711.91L117.82,706.71L117.43,700.66L122.01,698.87L120.74,695.76L120.7,686.89L122.92,681.37L117.03,677.77L110.6,678.25L105.12,680.61L98.45,679.45L96.4,677.2L100.19,664.87L98.36,645.22L95.72,632.04L96.94,617.82L86.71,619.1L77.72,609.6L71.55,606.97L58.59,604.38L46.34,596.67L40.03,589.05L30.98,575.19L27.11,564.27L23.48,559.05L24.24,555.18L15.02,546.13L0,526.39L52.47,543.73L56.66,545.89L76.69,552.87L81.04,553.55L113.55,549.66L122.93,549.69L126.79,548.5L141.65,547.67L157.25,550.65L163.65,554.28L167.7,552.37L168.48,548.52L172.65,545.93L181.67,544.09L183.79,542.05L191.18,541.51L212.8,544.24L250.34,533.01L274.91,526.12L279.77,518.44L273.46,512.85L279.15,499.21L279.91,487.42L276.34,484.85L277.7,478.61L280.96,471.89L279.65,470.08L285.97,462.11L291.64,459.67L296.95,453.62L299.2,445.86L307.47,439.61L313.15,438.68L313.2,443.32L328.09,446.42L337.93,443.89L352.93,435.99L350.43,432.49L344.94,433.34L343.62,427.15L349.85,427.11L356.58,420.86L362.15,419.59L366.44,416.75L372.35,407.26L378.38,411.92L385.3,411.89L392.9,407.64L399.64,411.14L400.42,415.55L404.93,420.77L410.66,421.08L420.96,415.16L425.04,406.41Z',
    },
    {
      id: 'punjab-basmati',
      name: 'Punjab',
      isRiceBelt: true,
      beltTitle: 'Punjab Basmati Bowl',
      sub: 'Gujranwala & Hafizabad',
      labelPos: { x: 590, y: 480 },
      fontSize: 27,
      d: 'M615.23,292.43L609.14,294.12L613.71,302.1L622,296.83L628.64,306.63L632.78,301.88L633.39,296.75L637.11,294.05L630.29,287L634.61,284.77L638.64,277.36L646.22,274.46L646.94,276.59L649.79,282.39L648.83,288.13L650.48,293.69L648.94,298.27L651.91,301.67L649.03,313.75L653.7,326.92L651.98,330.74L661.08,335.98L666.98,334.44L671.17,339.48L687.91,347.79L689.77,350.37L694.67,349.23L698.25,352.34L702.48,351.3L705.66,357.37L703.92,360.23L706.2,367.4L713.81,367.21L720.87,370.14L723.79,367.48L728.79,371.76L731.9,371.56L739.17,377.19L740.85,383.07L734.5,392L722.49,395.52L715.71,394.21L712.47,399.96L707.35,399.8L699.52,407.59L697.52,413.97L703.91,429.78L697.77,442.53L696.87,449.05L705.71,449.52L705.45,453.65L701.77,454.73L695.13,459.37L687.22,466.43L682.92,474.07L675.35,484.46L670.19,487.1L664.43,494.94L668.86,501.28L669.3,505.24L660.12,512.85L651.11,515.46L639.85,520.45L633.7,542.92L624.38,561.03L619.8,567L616.82,574.04L605.01,579.44L588.29,589.44L584.04,595.23L578.03,613.12L568.37,621.9L565.16,626.55L563.33,636.39L551.08,641.52L538.35,641.7L531.34,643.08L511.43,651.39L504.95,650.3L500.89,643.25L499.98,637.95L494.96,632.77L490.68,631.96L484.9,633.44L476.75,640.59L468.23,636.69L463.97,632.68L460.85,627.35L456.31,614.89L456.02,610.64L452.69,606.98L445.62,605.8L440.1,603.24L434.52,605.69L431.86,600.05L436.36,597.53L442.28,586.33L441.06,579.8L448.1,571.16L451.12,569.45L453.41,558.38L448.31,555.69L448.87,552.08L443.95,550.06L445.69,543.88L445.61,537.3L452.98,533.57L457.8,528.3L464.29,513.71L464.26,509.53L468.59,502.29L462.2,499.97L464.15,491.51L470.05,481.2L469.98,474.77L474.87,472.3L477.48,464.48L478.12,453.04L479.02,447.27L485.05,445.77L488.59,439.83L494.04,437.11L500.11,439.01L507.37,438.32L510.51,431.57L511.38,426.36L509.65,422.47L510.52,416.66L513.5,413.6L519.36,404.28L522.9,391.91L522.58,388.4L526.31,385.94L526.35,381.49L530.19,375.91L535.15,374.69L535.44,365.18L525.54,360.8L522.75,350.29L524.06,342.37L530.61,336.46L534.63,337.66L539.73,335.22L537.11,324.16L546.25,323.14L548.95,329.96L553.54,329.72L556.06,325.88L553.11,320.19L555.28,313.91L561.37,311.71L566.9,303.78L568.07,295.14L574.14,289.09L581.53,288.51L581.18,280.07L587.97,277.83L591.63,274.12L596.13,276.47L599.75,282.1L603.51,283.52L607.35,279.6L610.61,282.26L610.17,290.53Z',
    },
    {
      id: 'sindh-irri',
      name: 'Sindh',
      isRiceBelt: true,
      beltTitle: 'Sindh Rice Delta',
      sub: 'Larkana & Jacobabad',
      labelPos: { x: 410, y: 745 },
      fontSize: 27,
      d: 'M297.72,811.59L305.65,804.85L309.56,804.3L313.74,799.68L313.91,796.15L319.36,790.83L320.7,782.38L327.33,771.91L331.69,768.44L334.86,760.23L334.53,752.43L335.74,743.04L321.1,717.28L319.96,709.93L320.8,704.75L319.83,698.61L320.62,692.59L319.08,675.8L321.3,667.84L321.97,661.01L324.7,657.87L326.11,652.93L330.92,647.86L333.15,640.78L345.71,638.85L359.31,633.21L362.07,628.6L377.53,616.25L383.19,613.63L388.03,607.4L395.17,606.24L404.08,606.95L434.52,605.69L440.1,603.24L445.62,605.8L452.69,606.98L456.02,610.64L456.31,614.89L460.85,627.35L463.97,632.68L468.23,636.69L476.75,640.59L471.66,647.43L466.97,659.62L462.87,662.74L459.07,668.47L449.03,677.2L444.53,682.14L441.21,690.69L439.69,702.8L441.32,706.59L459.96,715.7L469.53,714.66L474.73,717.44L475.56,721.1L473.58,739.42L470.37,744.69L471.06,752.07L475.26,759.18L480.46,765.9L486.61,768.03L493.6,767.3L497.75,765.6L501.03,768.2L500.67,783.61L505.4,790.66L511.95,797.5L514.57,809.35L522.85,823.67L517.39,828.26L517.75,837.1L523.45,837.73L519.78,842.44L517.28,841.69L507.41,849.44L499.7,849.31L495.55,847.78L494.83,838.43L485.11,842.1L472.23,845.62L469.18,851.12L465.05,852.68L452.03,852.12L445.69,846.34L440.59,847.63L430.81,846.41L425.15,848.74L419.68,846.84L414.94,849.26L411.84,845.58L409.2,847.11L406.03,844.63L402.84,845.99L402.07,864.07L385.02,864.16L380.85,863.55L375.39,868.92L374.34,874.56L371.79,879.79L369.2,877.61L368.86,872.76L362.43,873.45L356.7,869.61L348.71,874.04L335.83,863.36L330.13,857.49L327.42,849.94L326.68,838.41L323.38,833.95L320.24,824.79L322.83,821.59L320.17,817.4L306.36,814.04L298.96,814.42Z',
    },
  ];

  return (
    <div className="relative w-full max-w-full sm:max-w-[440px] rounded-2xl sm:rounded-3xl bg-white border border-[#D5E5DC] shadow-[0_15px_40px_rgba(7,43,31,0.06)] p-4 sm:p-6 flex flex-col justify-between overflow-hidden select-none">
      {/* Header Bar */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-100 z-10">
        <div>
          <span className="text-[9px] xs:text-[10px] font-bold uppercase tracking-widest text-[#B8860B] block">
            GEOGRAPHIC PROVENANCE
          </span>
          <div className="text-xs xs:text-sm font-extrabold text-[#072B1F]">
            Pakistan Rice Basins
          </div>
        </div>
        <span className="text-[9px] xs:text-[10px] font-bold text-[#155437] bg-[#EAF5EF] px-2.5 py-1 rounded-md border border-[#BDE3CF] transition-all">
          {activeBeltId === 'punjab-basmati' && '📍 Punjab Basmati Active'}
          {activeBeltId === 'sindh-irri' && '📍 Sindh IRRI Active'}
          {activeBeltId === 'karachi-milling' && '⚡ Karachi Export Hub Active'}
        </span>
      </div>

      {/* Official Pakistan Geographic Vector Map */}
      <div className="relative w-full h-[260px] xs:h-[290px] sm:h-[350px] my-auto flex items-center justify-center py-2">
        <svg
          viewBox="-2 78.21 964 803.57"
          className="w-full h-full object-contain filter drop-shadow-sm select-none"
        >
          <defs>
            {/* Soft Glow Filter for Active Beacons */}
            <filter id="mapGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {provinces.map((prov) => {
            const isSelected = activeBeltId === prov.id;
            const isMilling = activeBeltId === 'karachi-milling';
            let fillColor = '#0D3828';
            let strokeColor = '#FFFFFF';
            let strokeWidth = '1.8';

            if (prov.id === 'punjab-basmati') {
              if (isSelected) {
                fillColor = '#D97706'; // Vibrant Golden Amber
                strokeColor = '#072B1F';
                strokeWidth = '3.5';
              } else if (isMilling) {
                fillColor = '#1F533E'; // Active supplier tint
                strokeColor = '#D97706';
                strokeWidth = '2';
              } else {
                fillColor = '#155437';
              }
            } else if (prov.id === 'sindh-irri') {
              if (isSelected) {
                fillColor = '#059669'; // Radiant Vivid Emerald
                strokeColor = '#FFFFFF';
                strokeWidth = '3.5';
              } else if (isMilling) {
                fillColor = '#1A4D39'; // Active supplier tint
                strokeColor = '#059669';
                strokeWidth = '2';
              } else {
                fillColor = '#0B3525';
              }
            } else if (prov.id === 'PK-BA') {
              fillColor = '#07241A';
            } else if (prov.id === 'PK-KP') {
              fillColor = '#092E20';
            } else if (prov.id === 'PK-GB') {
              fillColor = '#061E16';
            }

            return (
              <g
                key={prov.id}
                className={prov.isRiceBelt ? 'cursor-pointer transition-opacity hover:opacity-95' : ''}
                onClick={() => prov.isRiceBelt && onSelectBelt && onSelectBelt(prov.id)}
              >
                <path
                  d={prov.d}
                  fill={fillColor}
                  stroke={strokeColor}
                  strokeWidth={strokeWidth}
                  strokeLinejoin="round"
                  className="transition-all duration-500 ease-out"
                />

                {/* Province Text Labels */}
                <text
                  x={prov.labelPos.x}
                  y={prov.labelPos.y}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize={prov.fontSize}
                  fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
                  fontWeight="bold"
                  className="pointer-events-none select-none tracking-tight drop-shadow-sm"
                >
                  {prov.name}
                </text>

                {/* Subtitle tag on active rice belts */}
                {prov.isRiceBelt && (
                  <text
                    x={prov.labelPos.x}
                    y={prov.labelPos.y + 22}
                    textAnchor="middle"
                    fill={isSelected ? (prov.id === 'punjab-basmati' ? '#072B1F' : '#FFFFFF') : '#D5E5DC'}
                    fontSize={14}
                    fontFamily="sans-serif"
                    fontWeight="bold"
                    className="pointer-events-none transition-colors duration-300"
                  >
                    {prov.id === 'punjab-basmati' ? 'Basmati Bowl' : 'IRRI Delta'}
                  </text>
                )}
              </g>
            );
          })}

          {/* Dynamic Radar Wave & Epicenter Pin on Punjab (When Punjab Active) */}
          {activeBeltId === 'punjab-basmati' && (
            <g className="pointer-events-none">
              <circle cx="620" cy="370" r="10" fill="#D97706" opacity="0.8">
                <animate attributeName="r" from="8" to="38" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.9" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="620" cy="370" r="7" fill="#072B1F" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="620" cy="370" r="3.5" fill="#FBBF24" />
            </g>
          )}

          {/* Dynamic Radar Wave & Epicenter Pin on Sindh (When Sindh Active) */}
          {activeBeltId === 'sindh-irri' && (
            <g className="pointer-events-none">
              <circle cx="410" cy="720" r="10" fill="#10B981" opacity="0.8">
                <animate attributeName="r" from="8" to="38" dur="2s" repeatCount="indefinite" />
                <animate attributeName="opacity" from="0.9" to="0" dur="2s" repeatCount="indefinite" />
              </circle>
              <circle cx="410" cy="720" r="7" fill="#072B1F" stroke="#FFFFFF" strokeWidth="2.5" />
              <circle cx="410" cy="720" r="3.5" fill="#34D399" />
            </g>
          )}

          {/* Active Milling & Aging Transit Route Flow Lines */}
          {activeBeltId === 'karachi-milling' && (
            <g className="pointer-events-none">
              {/* Route 1: Punjab Basmati Bowl down to Karachi */}
              <path
                d="M620,370 Q510,610 330,820"
                fill="none"
                stroke="#D97706"
                strokeWidth="3.5"
                strokeDasharray="8,6"
                filter="url(#mapGlow)"
              >
                <animate attributeName="stroke-dashoffset" from="56" to="0" dur="1.8s" repeatCount="indefinite" />
              </path>

              {/* Route 2: Sindh Indus Basin down to Karachi Port */}
              <path
                d="M410,720 Q370,770 330,820"
                fill="none"
                stroke="#10B981"
                strokeWidth="3.5"
                strokeDasharray="8,6"
                filter="url(#mapGlow)"
              >
                <animate attributeName="stroke-dashoffset" from="56" to="0" dur="1.4s" repeatCount="indefinite" />
              </path>

              {/* Punjab & Sindh Departure Nodes */}
              <circle cx="620" cy="370" r="5" fill="#D97706" stroke="#FFFFFF" strokeWidth="2" />
              <circle cx="410" cy="720" r="5" fill="#10B981" stroke="#FFFFFF" strokeWidth="2" />
            </g>
          )}

          {/* Karachi Trade & Milling Hub Node */}
          <g
            className="cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={() => onSelectBelt && onSelectBelt('karachi-milling')}
          >
            {/* Luminous Pulsing Radar Rings when Karachi Milling is Active */}
            {activeBeltId === 'karachi-milling' && (
              <>
                <circle cx="330" cy="820" r="10" fill="#F59E0B" opacity="0.8">
                  <animate attributeName="r" from="10" to="44" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.95" to="0" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx="330" cy="820" r="10" fill="#10B981" opacity="0.6">
                  <animate attributeName="r" from="6" to="28" dur="1.6s" repeatCount="indefinite" />
                  <animate attributeName="opacity" from="0.8" to="0" dur="1.6s" repeatCount="indefinite" />
                </circle>
              </>
            )}

            <circle
              cx="330"
              cy="820"
              r={activeBeltId === 'karachi-milling' ? '9' : '7'}
              fill={activeBeltId === 'karachi-milling' ? '#F59E0B' : '#CFA744'}
              stroke="#FFFFFF"
              strokeWidth="2.5"
            />

            <rect
              x={activeBeltId === 'karachi-milling' ? '230' : '255'}
              y="834"
              width={activeBeltId === 'karachi-milling' ? '200' : '150'}
              height="26"
              rx="6"
              fill={activeBeltId === 'karachi-milling' ? '#072B1F' : '#072B1F'}
              stroke={activeBeltId === 'karachi-milling' ? '#F59E0B' : '#CFA744'}
              strokeWidth={activeBeltId === 'karachi-milling' ? '2' : '1'}
              className="transition-all duration-300"
            />

            <text
              x="330"
              y="851"
              textAnchor="middle"
              fill={activeBeltId === 'karachi-milling' ? '#FBBF24' : '#FFFFFF'}
              fontSize="12"
              fontWeight="bold"
              fontFamily="sans-serif"
            >
              {activeBeltId === 'karachi-milling'
                ? '★ Karachi Milling & Port Hub'
                : 'Karachi Rice Desk'}
            </text>
          </g>
        </svg>
      </div>

      {/* Bottom Summary Bar */}
      <div className="pt-3 border-t border-slate-100 flex flex-col xs:flex-row items-start xs:items-center justify-between text-[11px] sm:text-xs text-slate-600 font-medium z-10 gap-1">
        <span>Rice Belts: Punjab &bull; Sindh</span>
        <span className="text-[#072B1F] font-bold">Karachi Headquarters</span>
      </div>
    </div>
  );
}
