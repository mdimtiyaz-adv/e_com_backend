import * as Icons from 'lucide-react';
export function Icon({ name, size = 20 }: { name: string; size?: number }) {
  const C = (Icons as unknown as Record<string, React.ComponentType<{ size?: number }>>)[name] || Icons.Circle;
  return <C size={size} />;
}
