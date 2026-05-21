import { createLazyFileRoute } from '@tanstack/react-router';

export const Route = createLazyFileRoute('/settings')({
  component: SettingsRoute,
});

function SettingsRoute() {
  return <div className="p-4">Settings Content</div>;
}
