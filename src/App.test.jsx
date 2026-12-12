import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';

import App from './App';
import BookingForm from './components/BookingForm';

describe('Little Lemon', () => {
  it('renders the restaurant homepage', () => {
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByRole('heading', { name: 'Little Lemon' })
    ).toBeInTheDocument();
  });

  it('renders the reservation route', () => {
    render(
      <MemoryRouter initialEntries={['/booking']}>
        <App />
      </MemoryRouter>
    );

    expect(
      screen.getByLabelText(/choose date/i)
    ).toBeInTheDocument();
  });

  it('requires a valid time selection', () => {
    render(<BookingForm />);

    expect(
      screen.getByLabelText(/choose time/i)
    ).toBeInvalid();
  });

  it('supports occasion selection', async () => {
    const user = userEvent.setup();

    render(<BookingForm />);

    const occasion = screen.getByLabelText(/occasion/i);

    await user.selectOptions(occasion, 'birthday');

    expect(occasion).toHaveValue('birthday');
  });

  it('rejects invalid guest counts', () => {
    render(<BookingForm />);

    const guests = screen.getByLabelText(/number of guests/i);

    fireEvent.change(guests, { target: { value: '11' } });

    expect(guests).toBeInvalid();
  });

  it('displays a local reservation preview', async () => {
    const user = userEvent.setup();

    render(<BookingForm />);

    const date = screen.getByLabelText(/choose date/i);

    fireEvent.change(date, {
      target: { value: date.min }
    });

    await user.selectOptions(
      screen.getByLabelText(/choose time/i),
      '18:00'
    );

    await user.click(
      screen.getByRole('button', {
        name: /make your reservation/i
      })
    );

    expect(screen.getByRole('status')).toHaveTextContent(
      /no booking has been submitted/i
    );
  });
});

describe('Accessible navigation', () => {
  it('exposes the mobile navigation state', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const toggle = screen.getByRole('button', {
      name: /toggle navigation/i
    });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
  });

  it('navigates to the reservation form', async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    await user.click(
      screen.getByRole('link', {
        name: /reserve a table/i
      })
    );

    expect(
      screen.getByLabelText(/choose date/i)
    ).toBeInTheDocument();
  });
});
