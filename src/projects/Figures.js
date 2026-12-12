import React from 'react';
import benchmark from './benchmark.json';
import curves from './roc.json';
import touch from './touch-validation.webp';
import original from './original.webp';
import compressed from './compressed.jpg';
import reconstructed from './reconstructed.webp';
import cloakBefore from './cloak-before.jpg';
import cloakAfter from './cloak-after.jpg';
import windMap from './wind-map.webp';
import windMapPreview from './wind-map-preview.webp';

// Public benchmark only. The competition's hidden datasets were scored separately.
// github.com/hiepng15/budget-aware-unseen-nas/tree/main/results
const datasets = [...benchmark.datasets].sort((a, b) => b.accuracy - a.accuracy);
const totalRuntime = datasets.reduce((total, row) => total + row.runtime, 0);
const totalBudget = benchmark.limitSeconds * datasets.length;

function duration(seconds) {
  const rounded = Math.round(seconds);
  const hours = Math.floor(rounded / 3600);
  const minutes = Math.floor(rounded / 60) % 60;
  return `${hours}h ${minutes}m` + (rounded % 60 ? ` ${rounded % 60}s` : '');
}

export function NasBenchmark() {
  return (
    <div className="nas-benchmark">
      <p className="figure-subtitle">
        {benchmark.device} · {benchmark.limitSeconds / 60} min budget per dataset
      </p>
      <table aria-label="Best validation accuracy and actual runtime on seven public datasets">
        <thead>
          <tr><th>Dataset</th><th>Best validation accuracy</th><th>Runtime</th></tr>
        </thead>
        <tbody>
          {datasets.map(({ name, accuracy, runtime }) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>
                <div className="nas-result">
                  <span className="nas-track" aria-hidden="true">
                    <span style={{ width: `${accuracy * 100}%` }} />
                  </span>
                  {(accuracy * 100).toFixed(2)}%
                </div>
              </td>
              <td>{runtime.toFixed(1)} s</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="nas-totals">
        <div>Total runtime<strong>{duration(totalRuntime)}</strong></div>
        <div>Total budget<strong>{duration(totalBudget)}</strong></div>
      </div>
    </div>
  );
}

const series = [
  { color: '#0066cc' },
  { color: '#7c48ae', dash: '9 3' },
  { color: '#ba4a22', dash: '4 3' },
  { color: '#007b6d', dash: '10 3 2 3' },
  { color: '#b83475', dash: '2 3' },
];
const ticks = [0, 0.25, 0.5, 0.75, 1];
const x = rate => 54 + rate * 364;
const y = rate => 204 - rate * 192;

export function RocComparison() {
  return (
    <div className="roc-comparison">
      <p className="figure-subtitle">Clean signals and four levels of traffic noise</p>
      <svg className="roc-chart" viewBox="0 0 432 256" role="img"
        aria-label="True positive rate versus false positive rate. Clean signals have the largest area under the curve.">
        {ticks.map(tick => (
          <g key={tick}>
            <path d={`M${x(tick)} 12 V204 M54 ${y(tick)} H418`} stroke="var(--divider)" />
            <text x={x(tick)} y="224" textAnchor="middle">{tick}</text>
            <text x="44" y={y(tick) + 5} textAnchor="end">{tick}</text>
          </g>
        ))}
        <text x="236" y="249" textAnchor="middle">False positive rate</text>
        <text transform="translate(12 108) rotate(-90)" textAnchor="middle">True positive rate</text>
        <path d="M54 204 L418 12" stroke="#96969e" strokeDasharray="5 5" />
        {curves.map(({ label, points }, index) => (
          <polyline key={label} points={points.map(([fpr, tpr]) => `${x(fpr)},${y(tpr)}`).join(' ')}
            fill="none" stroke={series[index].color} strokeDasharray={series[index].dash}
            strokeLinejoin="round" strokeWidth={index === 0 ? 3 : 2.2} />
        )).reverse()}
      </svg>
      <div className="roc-legend" aria-label="Area under each ROC curve">
        {curves.map(({ label, auc }, index) => (
          <div key={label}>
            <svg viewBox="0 0 36 4" aria-hidden="true">
              <path d="M0 2 H36" stroke={series[index].color} strokeWidth="3" strokeDasharray={series[index].dash} />
            </svg>
            <strong>{label}</strong>
            <span>{auc.toFixed(4)}</span>
          </div>
        ))}
      </div>
      <p className="roc-caption">ROC-AUC by signal-to-noise ratio</p>
    </div>
  );
}

export function TouchComparison() {
  return (
    <div className="touch-comparison">
      <img src={touch} width="768" height="298" loading="lazy" alt="The DIGIT input, real GelSight Mini reading and model prediction for the same contact" />
      <div className="comparison-labels">
        <span><strong>DIGIT</strong>Input</span>
        <span><strong>GelSight Mini</strong>Ground truth</span>
        <span><strong>Model</strong>Prediction</span>
      </div>
    </div>
  );
}

// Formats and sizes describe the experiment files. The two PNG previews are served as lossless WebP.
const images = [
  { label: 'Original', format: 'TIFF', src: original, size: 768 },
  { label: 'Compressed', format: 'JPEG', src: compressed, size: 63 },
  { label: 'Reconstructed', format: 'PNG', src: reconstructed, size: 598 },
];

export function JpegComparison() {
  return (
    <div className="jpeg-comparison">
      <div className="comparison-labels">
        {images.map(({ label, format, src, size }) => (
          <div key={label}>
            <img src={src} width="512" height="512" loading="lazy" alt={`${label} mandrill`} />
            <strong>{label}</strong>
            {format} · {size} KB
          </div>
        ))}
      </div>
      <p>The JPEG is <strong>12× smaller</strong> than the original TIFF.</p>
    </div>
  );
}

export function CloakComparison() {
  return (
    <div className="cloak-comparison comparison-labels">
      <div>
        <img src={cloakBefore} width="539" height="601" loading="lazy"
          alt="Harry Potter holding the Invisibility Cloak open" />
        <strong>Before</strong>
      </div>
      <div>
        <img src={cloakAfter} width="338" height="371" loading="lazy"
          alt="Harry Potter looking down as his body disappears beneath the cloak" />
        <strong>After</strong>
      </div>
    </div>
  );
}

export function WindMap({ enlarged = false }) {
  return (
    <img className="wind-map" src={enlarged ? windMap : windMapPreview}
      width={enlarged ? 1800 : 680} height={enlarged ? 2437 : 921}
      loading={enlarged ? 'eager' : 'lazy'} alt="Illustrative map of Germany for wind farm planning" />
  );
}
