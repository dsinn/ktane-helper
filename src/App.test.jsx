import React from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';

it('renders without crashing', () => {
  render(<App />);
});

describe('nav auto-focus', () => {
  it('focuses the first text input in a section when its nav link is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'Passwords' }));

    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Column 1 letters' })).toHaveFocus());
  });

  it('focuses the textarea in a section when its nav link is clicked', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('link', { name: 'Morse Code' }));

    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Morse code substrings' })).toHaveFocus());
  });

  it('leaves focus on the nav link when the section has no text input', async () => {
    const user = userEvent.setup();
    render(<App />);

    const link = screen.getByRole('link', { name: 'Wires' });
    await user.click(link);
    await new Promise(requestAnimationFrame);

    expect(link).toHaveFocus();
  });
});
