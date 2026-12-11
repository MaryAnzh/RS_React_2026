import { Icon, Typography } from './components/ui';
import './styles/app.css';

export function App() {
  return (
    <main>
      <Typography as="h1" view="heading-md">
        <span>
          <Icon iconName="logo" width={100} />
        </span>
        Weather Dashboard — start here
      </Typography>
    </main>
  );
}
