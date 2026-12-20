// src/App.test.js
import { render, screen } from '@testing-library/react';
import App from './App';

test('renders channelchalet title', () => {
    render(<App />);
    const titleElement = screen.getByText(/channelchalet/i);
    expect(titleElement).toBeInTheDocument();
});
