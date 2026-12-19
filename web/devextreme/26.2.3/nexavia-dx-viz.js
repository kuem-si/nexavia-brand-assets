// Nexavia viz theme for DevExtreme 26.2.3 SVG components (Chart, PieChart, PolarChart, Funnel, Sankey, TreeMap, VectorMap,
// RangeSelector, Sparkline, Bullet, CircularGauge, LinearGauge, BarGauge). Status: APPROVED (ADR 0021); chart geometry
// APPROVED (ADR 0022).
//
// ThemeBuilder CSS styles only the HTML widgets; the SVG components take their colours from a registered viz theme.
// This module is configuration only: it reads the --nx-* tokens that dist/web/nexavia.tokens.css resolved for the
// current appearance and registers them with DevExtreme's public theme API. It does not wrap, patch or change any widget.
//
//   import { applyNexaviaVizTheme } from "./nexavia-dx-viz.js";
//   applyNexaviaVizTheme();          // once, before the first viz widget is created
//
// Chart rules (foundations-v1 §5): one member data colour for a single measured series, neutral for comparison,
// categorical colours only for unordered categories (the categorical palette starts with the member data colour, so a
// single series gets it automatically), status colours only where the value IS a status.
//
// Chart geometry (ADR 0022, APPROVED; owner request 2026-12-18, "charts that look like ApexCharts"): rounded columns
// (6 px, stacks too), 3 px lines with markers ringed in the surface colour, outlined translucent area fills, no value
// axis line, no ticks, horizontal grid only, round legend markers at the top, a dashed vertical crosshair, an ease-out
// entry, radial bars without end labels, slightly heavier sparklines and bullets without the zero line. Geometry only:
// every colour, font and palette is the token mapping below; tooltips keep no blurred shadow (ADR 0012).
import { registerTheme, currentTheme, refreshTheme } from "devextreme/viz/themes";
import { registerPalette } from "devextreme/viz/palette";

const tok = (name, el = document.documentElement) => getComputedStyle(el).getPropertyValue(name).trim();
const SVG_NS = "http://www.w3.org/2000/svg";

/** Legend marker: a solid circle in the series colour (also for translucent area fills), faded while the series is hidden. */
const roundMarker = (fallback) => (item, group) => {
  const circle = document.createElementNS(SVG_NS, "circle");
  const r = (item.marker?.size ?? 12) / 2;
  circle.setAttribute("cx", String(r));
  circle.setAttribute("cy", String(r));
  circle.setAttribute("r", String(r - 1));
  circle.setAttribute("fill", item.marker?.fill ?? fallback);
  circle.setAttribute("opacity", String(item.series && item.series.isVisible && !item.series.isVisible() ? 0.35 : 1));
  group.appendChild(circle);
};

export function nexaviaVizTokens(el = document.documentElement) {
  const t = (n) => tok(`--nx-${n}`, el);
  const dark = (el.dataset.appearance || el.dataset.nxTheme || "light").startsWith("dark");
  return {
    dark,
    font: t("font-family-ui") || "'Schibsted Grotesk', system-ui, sans-serif",
    series: t("member-data-series01"), accent: t("member-accent"), onAccent: t("member-on-accent"),
    compare: t("color-data-compare"), grid: t("color-data-grid"), gap: t("color-data-gap"),
    canvas: t("color-surface-canvas"), raised: t("color-surface-raised"), sunken: t("color-surface-sunken"),
    text: t("color-text-primary"), text2: t("color-text-secondary"), muted: t("color-text-muted"),
    subtle: t("color-border-subtle"), strong: t("color-border-strong"),
    critical: t("color-status-critical"), warning: t("color-status-warning"), success: t("color-status-success"),
    info: t("color-status-info"), offline: t("color-status-offline"),
    cat: [1, 2, 3, 4, 5, 6, 7, 8].map((i) => t(`color-data-cat-${i}`)),
    seq: [1, 2, 3, 4, 5, 6, 7].map((i) => t(`color-data-seq-${i}`)),
    div: [1, 2, 3, 4, 5, 6, 7].map((i) => t(`color-data-div-${i}`)),
  };
}

export function nexaviaVizTheme(T) {
  const font = (color = T.muted, size = 12, weight = 400) => ({ family: T.font, color, size, weight });
  // Chart geometry (ADR 0022): see the header.
  const point = { size: 8, border: { visible: true, width: 2, color: T.raised }, hoverStyle: { size: 10, border: { visible: true, width: 2, color: T.raised } } };
  const line = { width: 3, point };
  const area = { opacity: 0.22, border: { visible: true, width: 2.5 }, point: { visible: false } };
  const bar = { cornerRadius: 6 };
  const legendLayout = { verticalAlignment: "top", horizontalAlignment: "center", markerSize: 12, itemTextPosition: "right", columnItemSpacing: 20, markerTemplate: roundMarker(T.strong) };
  return {
    name: "nexavia.enterprise",
    font: font(T.muted),
    backgroundColor: T.raised,
    primaryTitleColor: T.text,
    secondaryTitleColor: T.text2,
    gridColor: T.grid,
    axisColor: T.strong,
    defaultPalette: "nexavia-categorical",
    title: { font: font(T.text, 17, 700), subtitle: { font: font(T.text2, 13) } },
    legend: { font: font(T.text2, 12), border: { color: T.subtle } },
    tooltip: {
      color: T.raised, border: { color: T.strong, width: 1 }, font: font(T.text, 13),
      shadow: { opacity: 0 }, cornerRadius: 8, paddingLeftRight: 12, paddingTopBottom: 8,
    },
    loadingIndicator: { backgroundColor: T.raised, font: font(T.text2, 13) },
    export: {
      backgroundColor: T.raised, font: font(T.text, 13),
      button: {
        default: { color: T.text2, borderColor: T.strong, backgroundColor: T.raised },
        hover: { color: T.text, borderColor: T.accent, backgroundColor: T.sunken },
        focus: { color: T.text, borderColor: T.accent, backgroundColor: T.sunken },
        active: { color: T.text, borderColor: T.accent, backgroundColor: T.sunken },
      },
      shadowColor: T.strong,
    },
    "chart:common": {
      commonSeriesSettings: {
        width: 2.5, point: { size: 8, border: { visible: true, color: T.raised, width: 2 }, hoverStyle: { size: 10, border: { color: T.raised } } },
        label: { font: font(T.text, 12, 600), backgroundColor: T.raised, border: { visible: true, color: T.strong }, connector: { color: T.strong } },
        hoverStyle: { hatching: { opacity: 0.4 } }, selectionStyle: { hatching: { opacity: 0.6 } },
        bar: { cornerRadius: 3 }, rangebar: { cornerRadius: 3 }, stackedbar: { cornerRadius: 0 },
        candlestick: { color: T.series, reduction: { color: T.compare } }, stock: { color: T.series, reduction: { color: T.compare } },
        valueErrorBar: { color: T.text2 },
      },
    },
    "chart:common:axis": {
      color: T.strong, grid: { color: T.grid }, minorGrid: { color: T.gap }, tick: { color: T.strong }, minorTick: { color: T.subtle },
      label: { font: font(T.muted, 12) }, title: { font: font(T.text2, 12, 600) },
      constantLineStyle: { color: T.text2, width: 1.5, dashStyle: "dash", label: { font: font(T.text2, 12, 600) } },
      stripStyle: { label: { font: font(T.text2, 12) } },
    },
    "chart:common:annotation": { font: font(T.text, 12), border: { color: T.strong }, color: T.raised, shadow: { opacity: 0 } },
    chart: {
      commonSeriesSettings: {
        bar, stackedbar: bar, fullstackedbar: bar, sidebysidestackedbar: bar, sidebysidefullstackedbar: bar, rangebar: bar,
        line, spline: line, stepline: line, stackedline: line, fullstackedline: line, stackedspline: line, fullstackedspline: line,
        area, splinearea: area, steparea: area, stackedarea: area, fullstackedarea: area, stackedsplinearea: area, fullstackedsplinearea: area, rangearea: area,
        scatter: { point },
      },
      barGroupPadding: 0.35,
      commonPaneSettings: { border: { color: T.subtle } },
      commonAxisSettings: { breakStyle: { color: T.strong }, tick: { visible: false }, minorTick: { visible: false }, grid: { color: T.grid || T.subtle, opacity: 1 } },
      argumentAxis: { color: T.subtle, grid: { visible: false } },
      valueAxis: { visible: false, grid: { visible: true } },
      crosshair: { color: T.strong, dashStyle: "dash", width: 1, horizontalLine: { visible: false }, verticalLine: { color: T.text2 }, label: { backgroundColor: T.text, font: font(T.raised, 12) } },
      legend: legendLayout,
      animation: { easing: "easeOutCubic", duration: 700 },
      zoomAndPan: { dragBoxStyle: { color: T.accent, opacity: 0.15 } },
      scrollBar: { color: T.strong },
    },
    pie: { legend: { ...legendLayout, verticalAlignment: "bottom" }, commonSeriesSettings: { border: { visible: true, color: T.raised, width: 2 }, label: { font: font(T.text, 12, 600), backgroundColor: T.raised, border: { visible: true, color: T.strong }, connector: { color: T.strong } } } },
    polar: { legend: legendLayout, commonAxisSettings: { color: T.strong, grid: { color: T.grid }, label: { font: font(T.muted, 12) } } },
    gauge: {
      title: { font: font(T.text, 15, 700) }, subtitle: { font: font(T.text2, 12) },
      scale: { tick: { color: T.strong }, minorTick: { color: T.subtle }, label: { font: font(T.muted, 12) } },
      rangeContainer: { backgroundColor: T.sunken },
      valueIndicators: {
        _default: { color: T.series }, rangebar: { color: T.series, backgroundColor: T.sunken, text: { font: font(T.text, 14, 700) } },
        twocolorneedle: { color: T.series, secondColor: T.text2 }, trianglemarker: { color: T.series },
        textcloud: { color: T.series, text: { font: font(T.onAccent, 13, 700) } }, rectangleneedle: { color: T.series }, triangleneedle: { color: T.series },
      },
    },
    barGauge: { backgroundColor: T.sunken, relativeInnerRadius: 0.45, label: { visible: false, font: font(T.text2, 12) }, title: { font: font(T.text, 15, 700) }, legend: { ...legendLayout, verticalAlignment: "bottom" } },
    rangeSelector: {
      scale: { tick: { color: T.strong, opacity: 0.6 }, minorTick: { color: T.subtle, opacity: 0.5 }, label: { font: font(T.muted, 12) }, breakStyle: { color: T.strong } },
      selectedRangeColor: T.accent,
      sliderMarker: { color: T.text, font: font(T.raised, 12, 600) },
      sliderHandle: { color: T.accent, opacity: 1 },
      shutter: { color: T.raised, opacity: 0.75 },
      chart: { valueAxis: { color: T.strong } },
    },
    map: {
      background: { borderColor: T.subtle, color: T.raised },
      layer: { label: { stroke: T.raised, font: font(T.text, 12, 600) } },
      "layer:area": { borderColor: T.raised, color: T.sunken, hoveredBorderColor: T.text, selectedBorderColor: T.accent, hoveredColor: T.subtle, selectedColor: T.series },
      "layer:line": { color: T.series, hoveredColor: T.accent, selectedColor: T.accent },
      "layer:marker:dot": { color: T.series, borderColor: T.raised, hoveredBorderColor: T.text, selectedBorderColor: T.accent },
      "layer:marker:bubble": { color: T.series, hoveredBorderColor: T.text, selectedBorderColor: T.accent },
      "layer:marker:pie": { hoveredBorderColor: T.text, selectedBorderColor: T.accent },
      "layer:marker:image": {},
      legend: { border: { color: T.subtle }, font: font(T.text2, 12), backgroundColor: T.raised },
      controlBar: { borderColor: T.strong, color: T.raised },
    },
    treeMap: {
      tile: { border: { color: T.raised, width: 1 }, label: { font: font(T.text, 12, 600) }, color: T.series },
      group: { color: T.sunken, border: { color: T.raised }, label: { font: font(T.text, 12, 700) }, hoverStyle: { color: T.subtle }, selectionStyle: { color: T.subtle } },
    },
    sparkline: {
      lineColor: T.series, lineWidth: 2.5, areaOpacity: 0.22, firstLastColor: T.text2, minColor: T.text2, maxColor: T.text2,
      barPositiveColor: T.series, barNegativeColor: T.compare, winColor: T.series, lossColor: T.compare, pointColor: T.raised, pointSize: 6,
    },
    bullet: { color: T.series, targetColor: T.text, targetWidth: 3, showZeroLevel: false },
    funnel: { item: { border: { visible: true, color: T.raised, width: 2 } }, label: { font: font(T.text, 12, 600), connector: { color: T.strong } } },
    sankey: {
      label: { font: font(T.text, 12, 600), shadow: { opacity: 0 } },
      node: { border: { visible: false }, width: 10 },
      link: { color: T.compare, opacity: 0.3, border: { visible: false }, hoverStyle: { opacity: 0.55 } },
    },
  };
}

/** Registers the palette and theme for the current appearance and makes it the current viz theme. */
export function applyNexaviaVizTheme(el = document.documentElement) {
  const T = nexaviaVizTokens(el);
  registerPalette("nexavia-categorical", { simpleSet: [T.series, ...T.cat.slice(1)], indicatingSet: [T.success, T.warning, T.critical], gradientSet: [T.seq[0], T.seq[6]], accentColor: T.series });
  registerPalette("nexavia-sequential", { simpleSet: T.seq, gradientSet: [T.seq[0], T.seq[6]], indicatingSet: [T.success, T.warning, T.critical], accentColor: T.seq[4] });
  registerPalette("nexavia-diverging", { simpleSet: T.div, gradientSet: [T.div[0], T.div[6]], indicatingSet: [T.success, T.warning, T.critical], accentColor: T.div[0] });
  registerTheme(nexaviaVizTheme(T), T.dark ? "generic.dark" : "generic.light");
  currentTheme("nexavia.enterprise");
  refreshTheme();
  return T;
}
