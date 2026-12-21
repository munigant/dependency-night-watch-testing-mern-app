import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Greeting from './Greeting.jsx';

describe('Greeting', () => {
  it('shows the app title and description', () => {
    render(<Greeting />);

    expect(screen.getByRole('heading', { name: 'Dependency Night Watch' })).toBeTruthy();
    expect(screen.getByText('A tiny app for practicing safe dependency updates.')).toBeTruthy();
  });
});
