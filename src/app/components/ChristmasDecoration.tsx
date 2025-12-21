import { Snowflake, Sparkles, Gift, CandyCane, Bell, Star, Trees } from 'lucide-react';

export function FloatingSnowflakes() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {[...Array(30)].map((_, i) => {
        const leftPosition = Math.random() * 100;
        const animationDelay = Math.random() * 10;
        const animationDuration = Math.random() * 5 + 8; // 8-13 seconds
        const size = Math.random() * 12 + 8; // 8-20px
        const drift = (Math.random() - 0.5) * 150; // Horizontal drift -75 to 75px
        
        return (
          <Snowflake
            key={i}
            className="absolute text-blue-300/30"
            style={{
              left: `${leftPosition}%`,
              width: `${size}px`,
              height: `${size}px`,
              animation: `snowfall ${animationDuration}s linear infinite`,
              animationDelay: `${animationDelay}s`,
              '--drift': `${drift}px`,
            } as React.CSSProperties & { '--drift': string }}
          />
        );
      })}
    </div>
  );
}

export function ChristmasOrnaments() {
  return (
    <div className="flex items-center justify-center gap-4 mb-6">
      <Gift className="text-red-500/60 w-8 h-8 animate-bounce" style={{ animationDelay: '0s', animationDuration: '2s' }} />
      <Star className="text-yellow-500/60 w-10 h-10" />
      <Bell className="text-yellow-500/60 w-8 h-8 animate-bounce" style={{ animationDelay: '0.5s', animationDuration: '2s' }} />
      <Sparkles className="text-yellow-500/60 w-10 h-10" />
      <CandyCane className="text-red-500/60 w-8 h-8 animate-bounce" style={{ animationDelay: '1s', animationDuration: '2s' }} />
    </div>
  );
}

export function ChristmasTrees() {
  return (
    <div className="flex items-center justify-center gap-6 mb-6">
      <div className="relative">
        {/* Outer glow effect */}
        <div className="absolute inset-0 w-28 h-28 rounded-full bg-green-500/10 blur-xl animate-pulse"></div>
        
        {/* Main wreath - double border for depth */}
        <div className="relative w-28 h-28">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-[6px] border-green-600/60 shadow-lg shadow-green-500/20"></div>
          {/* Inner ring */}
          <div className="absolute inset-2 rounded-full border-[4px] border-green-500/40"></div>
          
          {/* Decorative ornaments */}
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-500 shadow-lg shadow-red-500/50 animate-pulse"></div>
          <div className="absolute top-8 right-4 w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50" style={{ animationDelay: '0.3s' }}></div>
          <div className="absolute top-1/2 right-2 w-3 h-3 rounded-full bg-blue-400 shadow-lg shadow-blue-400/50 animate-pulse" style={{ animationDelay: '0.6s' }}></div>
          <div className="absolute bottom-8 right-5 w-2.5 h-2.5 rounded-full bg-red-400 shadow-lg shadow-red-400/50"></div>
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-yellow-500 shadow-lg shadow-yellow-500/50 animate-pulse" style={{ animationDelay: '0.9s' }}></div>
          <div className="absolute bottom-8 left-5 w-2.5 h-2.5 rounded-full bg-blue-500 shadow-lg shadow-blue-500/50"></div>
          <div className="absolute top-1/2 left-2 w-3 h-3 rounded-full bg-red-400 shadow-lg shadow-red-400/50 animate-pulse" style={{ animationDelay: '1.2s' }}></div>
          <div className="absolute top-8 left-4 w-2.5 h-2.5 rounded-full bg-yellow-400 shadow-lg shadow-yellow-400/50"></div>
          
          {/* Center star with glow */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
            <div className="absolute inset-0 blur-md">
              <Star className="text-yellow-400 w-10 h-10 fill-yellow-400" />
            </div>
            <Star className="relative text-yellow-300 w-10 h-10 fill-yellow-300 animate-pulse drop-shadow-[0_0_8px_rgba(250,204,21,0.8)]" />
          </div>
          
          {/* Ribbon bow at bottom */}
          <div className="absolute -bottom-4 left-1/2 -translate-x-1/2">
            <div className="flex items-center gap-1">
              {/* Left bow loop */}
              <div className="w-4 h-6 bg-gradient-to-br from-red-500 to-red-700 rounded-full transform -rotate-45 shadow-lg shadow-red-500/30"></div>
              {/* Center knot */}
              <div className="w-3 h-3 bg-gradient-to-br from-red-600 to-red-800 rounded-sm shadow-lg shadow-red-500/40"></div>
              {/* Right bow loop */}
              <div className="w-4 h-6 bg-gradient-to-br from-red-500 to-red-700 rounded-full transform rotate-45 shadow-lg shadow-red-500/30"></div>
            </div>
            {/* Ribbon tails */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 flex gap-2">
              <div className="w-1.5 h-6 bg-gradient-to-b from-red-600 to-transparent rounded-b transform -rotate-12"></div>
              <div className="w-1.5 h-6 bg-gradient-to-b from-red-600 to-transparent rounded-b transform rotate-12"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function GarlandDivider() {
  return (
    <div className="flex items-center justify-center gap-3 my-12">
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-red-500/20 to-transparent"></div>
      <Star className="text-yellow-500/40 w-4 h-4" />
      <Snowflake className="text-blue-400/40 w-4 h-4" />
      <Gift className="text-red-500/40 w-4 h-4" />
      <CandyCane className="text-red-400/40 w-4 h-4" />
      <Bell className="text-yellow-500/40 w-4 h-4" />
      <Star className="text-yellow-500/40 w-4 h-4" />
      <div className="flex-1 h-px bg-gradient-to-r from-transparent via-green-500/20 to-transparent"></div>
    </div>
  );
}