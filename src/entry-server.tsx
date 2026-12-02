import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import AppShell from './AppShell';

export function render(path: string): string {
  return renderToString(
    <StaticRouter location={path}>
      <AppShell />
    </StaticRouter>,
  );
}
