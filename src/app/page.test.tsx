// __tests__/Home.test.tsx
import { render, screen, waitFor } from '@testing-library/react';
import Home from './page';

describe('Home Page', () => {
  it('fetches and displays user data', async () => {
    render(<Home />);

    await waitFor(() => {
      expect(screen.getByTestId("name").textContent).toBe("Jane Doe");
      expect(screen.getByTestId("email").textContent).toBe("📧 JaneDoe@example.com");
    });
  });
});
