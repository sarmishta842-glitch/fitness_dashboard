'use client';

interface StatsCardProps {
  title: string;
  value: string;
  iconBgColor: string;
  icon: React.ReactNode;
  barColor: string;
}

export function StatsCard({ title, value, iconBgColor, icon, barColor }: StatsCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 shadow-sm hover:shadow-md transition-shadow">
      {/* Header */}
      <div className="mb-8 flex items-center gap-4">
        <div className={`flex h-20 w-20 items-center justify-center rounded-full ${iconBgColor}`}>
          {icon}
        </div>
        <div>
          <p className="text-sm text-muted-foreground font-medium">{title}</p>
          <h3 className="mt-2 text-3xl font-bold text-foreground">{value}</h3>
        </div>
      </div>

      {/* Progress Bar */}
      <div className={`h-2 rounded-full ${barColor}`}></div>
    </div>
  );
}
