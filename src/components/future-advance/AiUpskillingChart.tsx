// Static line chart for the "AI skills in demand" tab.
// TODO: add a scroll animation once the animation flow is confirmed.

const USING_AI = { label: "Respondents agreeing they are regularly using AI technologies", color: "#6D071A" };
const UPSKILLING = { label: "Respondents agreeing they have upskilling opportunities from their employer", color: "#E50068" };

// Values are percentages of respondents
const sectors: { lines: string[]; usingAi: number; upskilling: number; highlight?: boolean }[] = [
  { lines: ["Big Four", "accounting", "firm"], usingAi: 66, upskilling: 72, highlight: true },
  { lines: ["Mid-tier", "accounting", "firm"], usingAi: 63, upskilling: 41 },
  { lines: ["SMP / sole", "practitioner"], usingAi: 50, upskilling: 37 },
  { lines: ["Public", "sector"], usingAi: 43, upskilling: 35 },
  { lines: ["Financial", "services"], usingAi: 52, upskilling: 48 },
  { lines: ["Not-for-profit", "/ charity"], usingAi: 43, upskilling: 33 },
  { lines: ["Large", "corporate", "sector firm"], usingAi: 50, upskilling: 46 },
  { lines: ["Shared", "services"], usingAi: 56, upskilling: 53 },
  { lines: ["SME"], usingAi: 45, upskilling: 28 },
  { lines: ["Academia"], usingAi: 68, upskilling: 57 },
  { lines: ["Self-employed", "/ entrepreneur"], usingAi: 60, upskilling: 45 },
];

// ---- Geometry (SVG units) ----
const WIDTH = 1000;
const HEIGHT = 470;
const PLOT_TOP = 50; // y of the top of the value range
const PLOT_BOTTOM = 340; // y of the bottom of the value range
const Y_MIN = 20; // % at PLOT_BOTTOM
const Y_MAX = 80; // % at PLOT_TOP
const CATEGORY_LABEL_Y = 398;
const COLUMN = WIDTH / sectors.length;

const x = (index: number) => COLUMN * (index + 0.5);
const y = (value: number) =>
  PLOT_TOP + ((Y_MAX - value) / (Y_MAX - Y_MIN)) * (PLOT_BOTTOM - PLOT_TOP);

const linePoints = (key: "usingAi" | "upskilling") =>
  sectors.map((sector, index) => `${x(index)},${y(sector[key])}`).join(" ");

const series = [
  { key: "usingAi" as const, ...USING_AI },
  { key: "upskilling" as const, ...UPSKILLING },
];

const AiUpskillingChart = () => {
  return (
    <figure className="w-full sm:max-w-[500px] xl:max-w-[800px] mx-auto">
      <h3 className="text-[26px] sm:text-[32px] font-bold leading-tight text-[#6D071A] mb-5 max-w-[520px]">
        Upskilling opportunities in AI match to increased use of AI
      </h3>

      {/* Legend */}
      <ul className="space-y-2 mb-6 text-[14px] sm:text-[15px] text-[#6D071A]">
        {series.map((item) => (
          <li key={item.key} className="flex !flex-row flex-nowrap items-start gap-3">
            <span
              aria-hidden="true"
              className="block mt-[3px] w-2 sm:w-3.5 h-2 sm:h-3.5 shrink-0 rounded-full"
              style={{ backgroundColor: item.color }}
            />
            {/* Explicit color: a global rule recolors spans */}
            <span className="min-w-0 flex-1 text-[13px] sm:text-[15px] leading-snug text-[#6D071A]">
              {item.label}
            </span>
          </li>
        ))}
      </ul>

      {/* Chart: scrolls sideways on narrow screens, where 11 columns don't fit */}
      <div className="overflow-x-auto">
        <svg
          viewBox={`0 0 ${WIDTH} ${HEIGHT}`}
          className="w-full min-w-[335px] xl:min-w-[720px] h-auto"
          role="img"
          aria-label="Line chart comparing, by sector, the share of respondents regularly using AI technologies with the share who have upskilling opportunities from their employer. Full figures follow in a table."
        >
          {/* Highlighted Big Four column and dashed column guides */}
          {sectors.map((sector, index) =>
            sector.highlight ? (
              <rect
                key={`bg-${index}`}
                x={x(index) - COLUMN / 2 + 4}
                y={0}
                width={COLUMN - 8}
                height={HEIGHT}
                rx={14}
                fill="#EFEFEF"
              />
            ) : null
          )}
          {sectors.map((_, index) => (
            <line
              key={`guide-${index}`}
              x1={x(index)}
              x2={x(index)}
              y1={20}
              y2={CATEGORY_LABEL_Y - 24}
              stroke="#D9D9D9"
              strokeWidth={1}
              strokeDasharray="3 4"
            />
          ))}

          {/* Lines, then dots on top */}
          {series.map((item) => (
            <polyline
              key={`line-${item.key}`}
              points={linePoints(item.key)}
              fill="none"
              stroke={item.color}
              strokeWidth={2.5}
              strokeLinejoin="round"
            />
          ))}
          {series.map((item) =>
            sectors.map((sector, index) => (
              <circle
                key={`dot-${item.key}-${index}`}
                cx={x(index)}
                cy={y(sector[item.key])}
                r={7}
                fill={item.color}
              />
            ))
          )}

          {/* Value labels: the higher value above its dot, the lower one below */}
          {series.map((item) =>
            sectors.map((sector, index) => {
              const value = sector[item.key];
              const other = item.key === "usingAi" ? sector.upskilling : sector.usingAi;
              const above = value >= other;
              return (
                <text
                  key={`label-${item.key}-${index}`}
                  x={x(index)}
                  y={y(value) + (above ? -16 : 28)}
                  textAnchor="middle"
                  fontSize={15}
                  fontWeight={700}
                  fill={item.color}
                >
                  {value}%
                </text>
              );
            })
          )}

          {/* Category labels */}
          {sectors.map((sector, index) => (
            <text
              key={`category-${index}`}
              x={x(index)}
              y={CATEGORY_LABEL_Y}
              textAnchor="middle"
              fontSize={13.5}
              fontWeight={700}
              fill="#6D071A"
            >
              {sector.lines.map((line, lineIndex) => (
                <tspan key={lineIndex} x={x(index)} dy={lineIndex === 0 ? 0 : 17}>
                  {line}
                </tspan>
              ))}
            </text>
          ))}
        </svg>
      </div>

      <figcaption className="mt-6 text-[13px] leading-snug text-[#6D071A]">
        Percentage of respondents agreeing they are confident in the use of AI
        and that their organisation is providing AI upskilling opportunities.
      </figcaption>

      {/* The chart's figures, for screen readers */}
      <table className="sr-only">
        <caption>Upskilling opportunities in AI match to increased use of AI</caption>
        <thead>
          <tr>
            <th scope="col">Sector</th>
            <th scope="col">Regularly using AI technologies</th>
            <th scope="col">Upskilling opportunities from employer</th>
          </tr>
        </thead>
        <tbody>
          {sectors.map((sector) => (
            <tr key={sector.lines.join(" ")}>
              <th scope="row">{sector.lines.join(" ")}</th>
              <td>{sector.usingAi}%</td>
              <td>{sector.upskilling}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
};

export default AiUpskillingChart;
