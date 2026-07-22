import { render, screen } from '@testing-library/react';
import App from './App';

test('renderiza o nome no hero', () => {
  render(<App />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/KAUÃ/i);
});
