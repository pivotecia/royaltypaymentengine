// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders royaltypaymentengine title', () => {
    render(<App />);
    const titleElement = screen.getByText(/royaltypaymentengine/i);
    expect(titleElement).toBeInTheDocument();
});
