import { Snowflake, Sparkles, UtensilsCrossed, Gift, CandyCane, Bell, Star, MapPin } from 'lucide-react';
import { useRef, useState } from 'react';
import { MenuSection, MenuItemData } from './components/MenuSection';
import { ChristmasOrnaments, FloatingSnowflakes, ChristmasTrees, GarlandDivider } from './components/ChristmasDecoration';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const toggleMusic = async () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
        setIsPlaying(false);
      } else {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
        } catch (error) {
          console.log('Playback failed:', error);
          setIsPlaying(false);
        }
      }
    }
  };

  const appetizers: MenuItemData[] = [
    {
      id: 'app1',
      name: '🧀 Artisanal Cheese & Crackers Board',
      description: '数種類のチーズをクラッカーやパンとともに盛り合わせました。ワ���ンやドリンクと相性の良い、食事前に楽しめる一皿です。',
      price: '',
    },
    {
      id: 'app2',
      name: '🥣 Baked Spinach & Three-Cheese Dip',
      description: 'ほうれん草と数種類のチーズを合わせ、オーブンで焼き上げた温かいディップ。パンやクラッカーにつけてお召し上がりください。',
      price: '',
    },
  ];

  const soups: MenuItemData[] = [
    {
      id: 'soup1',
      name: '🍲 Velvety Potato & Naganegi Soup',
      description: 'じゃがいもと長ねぎをじっくり煮込み、なめらかに仕上げたクリーミーなスープ。寒い季節にぴったりの、やさしい味わいです。',
      price: '',
    },
  ];

  const salads: MenuItemData[] = [
    {
      id: 'salad1',
      name: '🥗 Crisp Apple & Toasted Walnut Salad',
      description: 'シャキッとしたりんごと香ばしくローストしたくるみを合わせた、爽やかなサラダ。シンプルなドレッシングで素材の味を引き立てています。',
      price: '',
    },
  ];

  const mains: MenuItemData[] = [
    {
      id: 'main1',
      name: '🍗 Herb-Roasted Chicken with Seasonal Vegetables',
      description: 'ハーブとバターで香ばしく焼き上げたローストチキン。季節の野菜を添えた、クリスマスらしいメインディッシュです。',
      price: '',
    },
    {
      id: 'main2',
      name: '🥔 Creamy Garlic Mashed Potatoes',
      description: 'にんにくの風味をきかせた、なめらかでコクのあるマッシュポテト。メイン料理と相性の良い定番の付け合わせです。',
      price: '',
    },
  ];

  const desserts: MenuItemData[] = [
    {
      id: 'des1',
      name: '🍰 Classic Bûche de Noël',
      description: 'チョコレートクリームを使った、フランスの伝統的なクリスマスケーキ。食後のデザートとしてお楽しみください。',
      price: '',
    },
  ];

  const beverages: MenuItemData[] = [
    {
      id: 'bev1',
      name: '🍷 Wines（ワイン）',
      description: '赤・白ワインをご用意しています。お料理に合わせてお楽しみください。',
      price: '',
    },
    {
      id: 'bev2',
      name: '🥃 Whisky（ウイスキー）',
      description: 'ストレート、ロック、ソーダ割りなど、お好みでどうぞ。',
      price: '',
    },
    {
      id: 'bev3',
      name: '🍶 Japanese Sake（日本酒）',
      description: '季節に合わせた日本酒をご用意しています。お料理とともにお楽しみください。',
      price: '',
    },
    {
      id: 'bev4',
      name: '☕ Coffee, Tea & Hot Chocolate（コーヒー・紅茶・ホットチョコレート）',
      description: '食後にゆっくりお楽しみいただける、温かいお飲み物です。',
      price: '',
    },
    {
      id: 'bev5',
      name: '🥤 Soft Drinks（ソフトドリンク）',
      description: 'コーラ、ジュース各種をご用意しています。',
      price: '',
    },
  ];

  return (
    <div className="min-h-screen bg-neutral-950 relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="fixed inset-0 bg-gradient-to-br from-red-950/30 via-neutral-950 to-green-950/30 opacity-50"></div>
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(220,38,38,0.1),transparent_50%)]"></div>
      
      {/* Floating Snowflakes Throughout */}
      <FloatingSnowflakes />
      
      {/* Header */}
      <header className="text-center py-20 px-4 relative overflow-hidden border-b border-red-900/20">
        <div className="absolute inset-0 bg-gradient-to-b from-red-950/10 to-transparent"></div>
        
        {/* Animated light beams */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-red-500/20 via-transparent to-transparent"></div>
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-green-500/20 via-transparent to-transparent"></div>
        
        <div className="relative z-10">
          {/* Christmas Ornaments */}
          <ChristmasOrnaments />
          
          {/* Christmas Trees */}
          <ChristmasTrees />
          
          {/* Date and Time */}
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-gradient-to-r from-red-950/40 via-neutral-900/60 to-green-950/40 backdrop-blur-sm border border-red-500/20 shadow-lg shadow-red-500/10">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse shadow-lg shadow-red-500/50"></div>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-300 to-green-400 tracking-wider">
                  Dec 27th, 2025 from 12:00PM onwards
                </span>
                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-lg shadow-green-500/50" style={{ animationDelay: '0.5s' }}></div>
              </div>
            </div>
          </div>
          
          {/* Location */}
          <div className="mb-8">
            <a 
              href="https://www.google.com/maps/dir//%E3%80%92333-0857+Saitama,+Kawaguchi,+Koyaba,+47-1+%E3%82%B7%E3%82%A8%E3%83%AB%E3%83%97%E3%83%AC%E3%83%BC%E3%83%8C/data=!4m6!4m5!1m1!4e2!1m2!1m1!1s0x6018eac4cfc72e5b:0x1913dfac5852a447?sa=X&ved=1t:707&ictx=111" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-8 py-4 rounded-full bg-white/5 backdrop-blur-lg border border-green-500/30 shadow-lg shadow-green-500/10 hover:shadow-green-500/20 hover:bg-white/10 transition-all group"
            >
              <MapPin className="w-5 h-5 text-green-400 group-hover:scale-110 transition-transform" />
              <span className="text-neutral-300 group-hover:text-white transition-colors">
                シエルプレーヌ203
              </span>
              <span className="text-xs text-green-400/60 group-hover:text-green-400 transition-colors">
                ↗
              </span>
            </a>
          </div>
          
          {/* Modern Header Content */}
          <div className="max-w-4xl mx-auto">
            <div className="inline-block mb-8">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
                <Star className="w-6 h-6 text-yellow-500 animate-pulse" />
                <div className="w-12 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent"></div>
              </div>
            </div>
            
            <h1 className="mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-green-500 text-6xl tracking-tight">
              CHRISTMAS PARTY
            </h1>
            
            <div className="text-red-400 tracking-[0.3em] text-sm mb-8 font-light">
              2025
            </div>
            
            <div className="h-px w-32 bg-gradient-to-r from-transparent via-white/50 to-transparent mx-auto mb-8"></div>
            
            <p className="text-neutral-400 max-w-2xl mx-auto mb-8 text-lg tracking-wide font-light">
              いつもありがとう、今年も大変お世話になりました
            </p>
            
            <div className="flex items-center justify-center gap-6">
              <div className="w-16 h-px bg-gradient-to-r from-transparent to-red-500/50"></div>
              <Sparkles className="w-5 h-5 text-red-500" />
              <Bell className="w-5 h-5 text-green-500" />
              <CandyCane className="w-5 h-5 text-red-500" />
              <div className="w-16 h-px bg-gradient-to-l from-transparent to-red-500/50"></div>
            </div>
          </div>
        </div>
      </header>

      {/* Menu Sections */}
      <main className="max-w-6xl mx-auto px-4 py-16 pb-8 relative z-10">
        <MenuSection title="🍽️ STARTERS" items={appetizers} />
        <GarlandDivider />
        
        <MenuSection title="🍲 SOUPS" items={soups} />
        <GarlandDivider />
        
        <MenuSection title="🥗 SALADS" items={salads} />
        <GarlandDivider />
        
        <MenuSection title="🍗 MAINS" items={mains} />
        <GarlandDivider />
        
        <MenuSection title="🍰 DESSERTS" items={desserts} />
        <GarlandDivider />
        
        <MenuSection title="🍷 BEVERAGES" items={beverages} columns={2} />
      </main>

      {/* Footer */}
      <footer className="text-center py-20 px-4 bg-gradient-to-b from-transparent to-red-950/20 text-neutral-400 relative overflow-hidden border-t border-red-900/20 mt-8">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-0 left-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 right-0 w-64 h-64 bg-green-500/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-4 mb-8">
            <Snowflake className="w-8 h-8 text-blue-400/50 animate-spin" style={{ animationDuration: '15s' }} />
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-red-500/30 to-transparent"></div>
            <Star className="w-6 h-6 text-yellow-500/50" />
            <div className="w-px h-8 bg-gradient-to-b from-transparent via-red-500/30 to-transparent"></div>
            <Snowflake className="w-8 h-8 text-blue-400/50 animate-spin" style={{ animationDuration: '15s' }} />
          </div>
          
          <h3 className="text-2xl mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-white to-green-500 tracking-wider">
            With love Avi and Maiha
          </h3>
          
          <p className="mb-8 text-lg tracking-wide font-light">
            一緒にお祝いできるのを楽しみにしています
          </p>
          
          <div className="flex items-center justify-center gap-6 text-sm">
            <span className="text-red-400">MERRY CHRISTMAS</span>
            <Star className="w-3 h-3 text-yellow-500" />
            <span className="text-green-400">HAPPY HOLIDAYS</span>
          </div>
        </div>
      </footer>

      {/* Music Player */}
      <audio ref={audioRef} loop>
        <source src="/christmas-menu/christmas-music.mp3" type="audio/mpeg" />
      </audio>
      
      <button 
        onClick={toggleMusic}
        className="fixed bottom-6 left-6 bg-white/10 backdrop-blur-lg border border-white/20 rounded-full p-4 shadow-[0_0_20px_rgba(255,0,0,0.3)] hover:shadow-[0_0_30px_rgba(255,0,0,0.5)] transition-all z-50"
        aria-label={isPlaying ? 'Pause music' : 'Play music'}
      >
        <span className="text-2xl">{isPlaying ? '🔇' : '🎵'}</span>
      </button>
    </div>
  );
}