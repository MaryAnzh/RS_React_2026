import { ThemeToggle } from '~components';
import { APP_TITLE } from '~constants';

import './styles/app.css';

export function App() {
  return (
    <main>
      <h1>{APP_TITLE}</h1>
      <ThemeToggle />
    </main>
  );
}
