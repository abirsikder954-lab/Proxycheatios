import { Shield, Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <div className="min-h-[100dvh] w-full terminal-grid text-foreground flex flex-col font-sans">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-[#120000] border-b border-border shadow-md">
        <div className="flex items-center gap-3">
          <Shield className="w-8 h-8 text-primary" />
        </div>
        <h1 className="text-xl font-bold tracking-widest text-primary drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]">
          HEAT BFUN
        </h1>
        <Button variant="ghost" size="icon" className="text-primary hover:text-white hover:bg-primary/20">
          <Menu className="w-8 h-8" />
        </Button>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-md w-full mx-auto p-6 space-y-8 mt-4">
        {/* Main Panel */}
        <section className="space-y-4">
          <h2 className="text-3xl font-black text-center text-primary mb-6 drop-shadow-[0_0_8px_rgba(255,0,0,0.8)] tracking-wide">
            XIT PROXY WI-FI
          </h2>
          
          <div className="bg-[#160000] border-2 border-[#550000] rounded-xl p-6 shadow-[0_0_15px_rgba(255,0,0,0.15)] space-y-5 relative overflow-hidden">
            <div className="absolute inset-0 pointer-events-none opacity-5 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,#ff0000_2px,#ff0000_4px)]"></div>
            
            <div className="space-y-2 relative z-10">
              <label className="text-xs font-bold text-[#ff5a5a] tracking-wider uppercase">
                SUA KEY DE ACESSO
              </label>
              <Input 
                placeholder="Cole sua key aqui..." 
                className="bg-[#0b0000] border-[#550000] text-white placeholder:text-muted-foreground focus-visible:ring-primary h-12 text-sm font-mono"
              />
            </div>
            
            <div className="space-y-2 relative z-10">
              <label className="text-xs font-bold text-[#ff5a5a] tracking-wider uppercase">
                NOVO ENDEREÇO DE IP
              </label>
              <Input 
                placeholder="Ex: 177.123.45.67" 
                className="bg-[#0b0000] border-[#550000] text-white placeholder:text-muted-foreground focus-visible:ring-primary h-12 text-sm font-mono"
              />
            </div>

            <Button className="w-full h-14 mt-4 bg-[#ff0000] hover:bg-[#cc0000] text-white font-black text-lg tracking-widest shadow-[0_0_20px_rgba(255,0,0,0.4)] transition-all uppercase relative z-10">
              ATIVAR XIT
            </Button>
          </div>
        </section>

        {/* Action Buttons */}
        <section className="space-y-3">
          <Button className="w-full h-12 bg-green-600 hover:bg-green-700 text-white font-bold tracking-wide border-2 border-green-800 shadow-[0_0_10px_rgba(0,255,0,0.2)] justify-start px-4">
            <span className="mr-2">💬</span> KEYS GRATIS FREE
          </Button>
          <Button className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-bold tracking-wide border-2 border-blue-800 shadow-[0_0_10px_rgba(0,0,255,0.2)] justify-start px-4">
            <span className="mr-2">⬇</span> CERTIFICADO (HS ANTENA)
          </Button>
          <Button className="w-full h-12 bg-purple-600 hover:bg-purple-700 text-white font-bold tracking-wide border-2 border-purple-800 shadow-[0_0_10px_rgba(128,0,128,0.2)] justify-start px-4">
            <span className="mr-2">⬇</span> CERTIFICADO (HS PESCOÇO)
          </Button>
        </section>

        {/* Proxy Info Cards */}
        <section className="space-y-4 pt-4">
          <div className="bg-[#170000] border border-[#550000] rounded-lg p-4 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-600"></div>
            <h3 className="font-bold text-[#ff5a5a] mb-2 flex items-center gap-2">
              <span className="text-xl">🎯</span> PROXY HS PESCOÇO
            </h3>
            <div className="text-xs font-mono text-gray-300 space-y-1">
              <p>SERVIDOR: <span className="text-white">144.172.100.226</span></p>
              <p>PORTA: <span className="text-white">10099</span></p>
            </div>
          </div>

          <div className="bg-[#170000] border border-[#550000] rounded-lg p-4 shadow-sm relative overflow-hidden">
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-orange-600"></div>
            <h3 className="font-bold text-[#ff5a5a] mb-2 flex items-center gap-2">
              <span className="text-xl">🔥</span> PROXY HS PESCOÇO + ANTENA
            </h3>
            <div className="text-xs font-mono text-gray-300 space-y-1">
              <p>SERVIDOR: <span className="text-white">69.197.176.242</span></p>
              <p>PORTA: <span className="text-white">10065</span></p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
