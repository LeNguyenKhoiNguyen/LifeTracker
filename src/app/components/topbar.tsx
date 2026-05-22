export function Topbar({ badges = 0 }: { title?: string; subtitle?: string; badges?: number }) {
  return (
    <header className="flex justify-between items-center h-16 px-8 bg-surface w-full z-10 flex-shrink-0 border-b border-outline-variant">
      <div className="flex-1">
        <div className="relative w-64">
          <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-on-surface-variant select-none">search</span>
          <input
            className="w-full pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-full focus:ring-2 focus:ring-primary text-sm text-on-surface placeholder-on-surface-variant outline-none"
            placeholder="Tìm kiếm..."
            type="text"
          />
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-highest relative">
          <span className="material-symbols-outlined select-none">notifications</span>
          {badges > 0 && (
            <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-error rounded-full" />
          )}
        </button>
        <button className="text-on-surface-variant hover:text-primary transition-colors p-2 rounded-full hover:bg-surface-container-highest">
          <span className="material-symbols-outlined select-none">help_outline</span>
        </button>
        <div className="w-8 h-8 rounded-full bg-primary-fixed overflow-hidden cursor-pointer ml-2 border border-outline-variant">
          <img
            alt="User profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAOzbTTu_vDjDI5gZzUwoC-EyNmwP3c6Q67BEa71GsjixA2DLSchj2hEZPjax9KNRDYO7Sb_wIwYE6mR6CY_3-aM2d-4t_8HgYf0Yenvh-HmsK68BGb9_b_BkbNbA9GW7LLsmspMChzpEhXpqwqYujzI4HcDK2BofcC2jIGsXkkvkRmE4ygPv7MjLzCdw-jsGdEQOApOfw_7CvrUuWjUWUVnvo9QX3YS4gMZkyraj0ZtylfpNWCy2uldi6wRw52T7y9WRWkqfBmdGmt"
          />
        </div>
      </div>
    </header>
  );
}
