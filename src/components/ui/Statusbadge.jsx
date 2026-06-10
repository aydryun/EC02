export function StatusBadge({ status }) {

  const styles = {
    critical: 'bg-red-100 text-red-800 border border-red-300',
    warning: 'bg-yellow-100 text-yellow-800 border border-yellow-300',
    stable: 'bg-green-100 text-green-800 border border-green-300',
    positive: 'bg-green-100 text-green-800',
    negative: 'bg-red-100 text-red-800',
    mixed: 'bg-gray-100 text-gray-800',
    bot: 'bg-orange-100 text-orange-800',
    sarcasm: 'bg-purple-100 text-purple-800 italic',
  };

  const label = status
    .replace(/_/g, ' ')
    .split(' ')
    .map(w => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');

  return (
    <div class="px-1 red">
      {label}
    </div>
  );
}
