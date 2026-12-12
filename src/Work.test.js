import { render, screen, within } from '@testing-library/react';
import Work from './Work';
import { WindMap } from './projects/Figures';
import curves from './projects/roc.json';

test('links to the four public projects and keeps the map disclaimer local', () => {
  render(<Work />);
  const cards = screen.getAllByRole('article');
  expect(cards).toHaveLength(6);
  const [nas, touch, acoustic, jpeg, cloak, wind] = cards.map(card => within(card));
  expect(nas.getByRole('link')).toHaveAttribute('href', 'https://github.com/hiepng15/budget-aware-unseen-nas');
  expect(acoustic.getByRole('link')).toHaveAttribute('href', 'https://github.com/hiepng15/acoustic-emission-wire-break-detection');
  expect(jpeg.getByRole('link')).toHaveAttribute('href', 'https://github.com/hiepng15/fast-jpeg');
  expect(cloak.getByRole('link')).toHaveAttribute('href', 'https://github.com/hiepng15/real-time-invisible-cloak');
  expect(touch.queryByRole('link')).not.toBeInTheDocument();
  expect(touch.getByText(/not yet publicly available/i)).toBeVisible();
  expect(wind.queryByRole('link')).not.toBeInTheDocument();
  expect(wind.getByText(/source code is confidential/i)).toBeVisible();
  expect(wind.getByRole('figure')).toContainElement(screen.getByText(/modified to protect/i));
});

test('only requests the full wind map for the enlarged view', () => {
  const { rerender } = render(<WindMap />);
  expect(screen.getByRole('img')).toHaveAttribute('src', 'wind-map-preview.webp');
  rerender(<WindMap enlarged />);
  expect(screen.getByRole('img')).toHaveAttribute('src', 'wind-map.webp');
});

test('identifies the two film stills as inspiration for the invisible cloak', () => {
  render(<Work />);
  const figure = screen.getByRole('button', { name: 'Enlarge Real-Time Invisible Cloak' }).closest('figure');
  const images = within(figure).getAllByRole('img');
  expect(images).toHaveLength(2);
  expect(images[0]).toHaveAttribute('src', 'cloak-before.jpg');
  expect(images[1]).toHaveAttribute('src', 'cloak-after.jpg');
  expect(figure).toHaveTextContent(/Inspired by the Invisibility Cloak from the Harry Potter series/);
});

test('distinguishes public runtime from budget and competition ranking', () => {
  render(<Work />);
  const benchmark = within(screen.getByRole('table'));
  expect(benchmark.getAllByRole('row')).toHaveLength(8);
  expect(screen.getByText(/7th Place · NAS Unseen-Data Competition 2026/)).toBeVisible();
  expect(screen.getByText('Total runtime')).toHaveTextContent('2h 48m 41s');
  expect(screen.getByText('Total budget')).toHaveTextContent('3h 30m');
});

test('all five plotted curves reproduce the published ROC areas', () => {
  expect(curves.map(curve => curve.label)).toEqual(['Clean', '15 dB', '10 dB', '5 dB', '2 dB']);
  const expectedAuc = [0.9964, 0.8634, 0.8531, 0.9081, 0.9445];
  curves.forEach(({ points, auc }, index) => {
    let area = 0;
    for (let i = 1; i < points.length; i++) {
      const [x0, y0] = points[i - 1];
      const [x1, y1] = points[i];
      area += (x1 - x0) * (y0 + y1) / 2;
    }
    expect(area).toBeCloseTo(auc, 10);
    expect(auc).toBeCloseTo(expectedAuc[index], 4);
  });
});
