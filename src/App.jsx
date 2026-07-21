import { RouterProvider } from 'react-router-dom';
import { router } from './routes/routes';
import { AuthProvider } from './context/AuthContext';
import { ThesisProvider } from './context/ThesisContext';
import { ThemeProvider } from './context/ThemeContext';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ThesisProvider>
          <RouterProvider router={router} />
        </ThesisProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
