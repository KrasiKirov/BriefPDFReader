import { render, screen } from '@testing-library/react';
import App from './App';

test('renders the BriefPDF Reader upload screen', () => {
  render(<App />);
  expect(screen.getByRole('heading', { name: /BriefPDF\s*Reader/i })).toBeInTheDocument();
  expect(screen.getByText(/Browse/i)).toBeInTheDocument();
});
