import { render, screen } from '@testing-library/react';

jest.mock(
  'react-router-dom',
  () => ({
    Link: ({ children, to, ...props }) => {
      const React = require('react');
      return React.createElement('a', { href: to, ...props }, children);
    },
  }),
  { virtual: true }
);

import LandingPage from './components/LandingPage';

test('renders the SharpATS landing page', () => {
  render(<LandingPage />);
  expect(
    screen.getByRole('heading', {
      name: /turn recruiting signals into weekly new starts/i,
    })
  ).toBeInTheDocument();
  expect(screen.getByText(/Outcome-based recruiting intelligence/i)).toBeInTheDocument();
});
