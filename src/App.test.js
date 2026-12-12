import { act, render, screen, within } from '@testing-library/react';
import App from './App';

afterEach(() => {
  jest.useRealTimers();
});

test('shows the portfolio sections and portrait after the loading screen', () => {
  jest.useFakeTimers();
  render(<App />);
  expect(screen.getByAltText('Loading...')).toBeInTheDocument();
  act(() => { jest.advanceTimersByTime(1699); });
  expect(screen.getByAltText('Loading...')).toBeInTheDocument();
  act(() => { jest.advanceTimersByTime(1); });

  expect(screen.queryByAltText('Loading...')).not.toBeInTheDocument();
  const main = within(screen.getByRole('main'));
  expect(main.getByRole('heading', { level: 1, name: /Huy Hiep Nguyen/ })).toBeVisible();
  expect(main.getByRole('img', { name: 'Huy Hiep Nguyen' })).toBeVisible();
  const links = within(screen.getByRole('navigation')).getAllByRole('link');
  expect(links).toHaveLength(4);
  for (const link of links) {
    const section = document.getElementById(link.hash.slice(1));
    expect(section).toBeVisible();
    expect(within(section).getByRole('heading', { level: 2 })).toBeVisible();
  }
  const contact = within(main.getByRole('region', { name: /Get in Touch/ }));
  expect(contact.getByRole('link', { name: 'Email Me' })).toHaveAttribute(
    'href', 'mailto:hiep.nguyen@stud.uni-hannover.de'
  );
  const linkedin = contact.getByRole('link', { name: 'LinkedIn' });
  expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/huyhiepnguyen/');
  expect(linkedin).toHaveAttribute('target', '_blank');
  const footer = screen.getByRole('contentinfo');
  expect(footer).toBeVisible();
  expect(footer).toHaveTextContent(`© ${new Date().getFullYear()} Hiep Nguyen`);
  expect(footer).toHaveTextContent('Version 29.0');
});
