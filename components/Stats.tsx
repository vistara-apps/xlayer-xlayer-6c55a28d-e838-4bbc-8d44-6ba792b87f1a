'use client';

export function Stats() {
  const stats = [
    { label: 'Chain ID', value: '196' },
    { label: 'Gas Token', value: 'OKB' },
    { label: 'TPS Capability', value: '5,000' },
    { label: 'Network', value: 'X Layer' },
  ];

  return (
    <div className="bg-gray-900 py-12 border-y border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl font-bold text-blue-500 mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-gray-400">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
