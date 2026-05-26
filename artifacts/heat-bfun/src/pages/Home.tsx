import { Shield, Menu, Wifi, Copy, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useState, useEffect } from "react";

const BOT_USERNAME = "server8888test_bot";

export default function Home() {
  const [key, setKey] = useState("");
  const [ip, setIp] = useState("");
  const [detectedIp, setDetectedIp] = useState("");
  const [loadingIp, setLoadingIp] = useState(true);
  const [activating, setActivating] = useState(false);
  const [activated, setActivated] = useState(false);
  const [copiedBar, setCopiedBar] = useState(false);

  useEffect(() => {
    setLoadingIp(true);
    fetch("https://api.ipify.org?format=json")
      .then((r) => r.json())
      .then((data) => {
        setDetectedIp(data.ip);
        setIp(data.ip);
      })
      .catch(() => setDetectedIp(""))
      .finally(() => setLoadingIp(false));
  }, []);

  function handleActivate() {
    if (!key.trim()) return;
    setActivating(true);
    setTimeout(() => {
      const startParam = encodeURIComponent(`key_${key.trim()}_ip_${ip.trim()}`);
      window.open(`https://t.me/${BOT_USERNAME}?start=${startParam}`, "_blank");
      setActivating(false);
      setActivated(true);
      setTimeout(() => setActivated(false), 3000);
    }, 1200);
  }

  function copyIpBar() {
    navigator.clipboard.writeText(detectedIp).then(() => {
      setCopiedBar(true);
      setTimeout(() => setCopiedBar(false), 1500);
    });
  }

  return (
    <div className="min-h-[100dvh] w-full terminal-grid text-foreground flex flex-col font-sans">
      {/* Header */}
      <header className="flex items-center justify-between px-5 py-4 bg-[#120000] border-b border-[#550000] shadow-[0_2px_20px_rgba(255,0,0,0.15)]">
        <div className="w-10 h-10 border-2 border-primary rounded-xl flex items-center justify-center shadow-[0_0_12px_rgba(255,0,0,0.4)]">
          <Shield className="w-5 h-5 text-primary" />
        </div>
        <h1 className="text-2xl font-black tracking-[0.25em] text-primary drop-shadow-[0_0_12px_rgba(255,0,0,0.6)]">
          HEAT BFUN
        </h1>
        <Button variant="ghost" size="icon" className="text-primary hover:text-white hover:bg-primary/20 w-10 h-10">
          <Menu className="w-6 h-6" />
        </Button>
      </header>

      {/* IP Detection Bar */}
      <div className="bg-[#0d0000] border-b border-[#330000] px-5 py-2 flex items-center gap-2">
        <Wifi className="w-3.5 h-3.5 text-[#ff5a5a] shrink-0" />
        <span className="text-[10px] font-black text-[#ff5a5a] tracking-widest uppercase">IP DETECTADO:</span>
        {loadingIp ? (
          <Loader2 className="w-3.5 h-3.5 text-primary animate-spin" />
        ) : (
          <>
            <span className="text-[11px] font-mono text-white tracking-wider">
              {detectedIp || "—"}
            </span>
            {detectedIp && (
              <button
                onClick={copyIpBar}
                className="ml-1 text-[#550000] hover:text-primary transition-colors"
                title="Copiar IP"
              >
                {copiedBar ? (
                  <CheckCircle className="w-3 h-3 text-green-500" />
                ) : (
                  <Copy className="w-3 h-3" />
                )}
              </button>
            )}
          </>
        )}
      </div>

      {/* Main Content */}
      <main className="flex-1 max-w-md w-full mx-auto p-5 space-y-6 mt-2">
        {/* Main Panel */}
        <section>
          <h2 className="text-4xl font-black text-center text-primary mb-5 drop-shadow-[0_0_12px_rgba(255,0,0,0.9)] tracking-wider">
            XIT PROXY WI-FI
          </h2>

          <div className="bg-[#160000] border-2 border-[#550000] rounded-2xl p-5 shadow-[0_0_25px_rgba(255,0,0,0.12)] space-y-4">
            {/* Key Input */}
            <div className="space-y-1.5">
              <label className="text-[11px] font-black text-[#ff5a5a] tracking-[0.2em] uppercase block">
                SUA KEY DE ACESSO
              </label>
              <Input
                data-testid="input-key"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Cole sua key aqui..."
                className="bg-[#0b0000] border-[#440000] text-white placeholder:text-[#553333] focus-visible:ring-primary h-12 text-sm font-mono tracking-wider"
              />
            </div>

            {/* IP Input */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <label className="text-[11px] font-black text-[#ff5a5a] tracking-[0.2em] uppercase">
                  NOVO ENDEREÇO DE IP
                </label>
                {detectedIp && (
                  <button
                    onClick={() => setIp(detectedIp)}
                    className="text-[9px] font-black text-[#ff5a5a]/60 hover:text-[#ff5a5a] tracking-wider uppercase transition-colors"
                  >
                    ← USAR MEU IP
                  </button>
                )}
              </div>
              <Input
                data-testid="input-ip"
                value={ip}
                onChange={(e) => setIp(e.target.value)}
                placeholder="Ex: 177.123.45.67"
                className="bg-[#0b0000] border-[#440000] text-white placeholder:text-[#553333] focus-visible:ring-primary h-12 text-sm font-mono tracking-wider"
              />
            </div>

            {/* Activate Button */}
            <Button
              data-testid="button-activate"
              onClick={handleActivate}
              disabled={activating || !key.trim()}
              className="w-full h-14 mt-2 bg-[#ff0000] hover:bg-[#cc0000] disabled:opacity-40 text-white font-black text-lg tracking-[0.2em] shadow-[0_0_25px_rgba(255,0,0,0.5)] transition-all uppercase"
            >
              {activating ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  ATIVANDO...
                </span>
              ) : activated ? (
                <span className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-300" />
                  ATIVADO ✅
                </span>
              ) : (
                "ATIVAR XIT"
              )}
            </Button>

            {activated && (
              <p className="text-[10px] text-center text-green-400 font-black tracking-widest animate-pulse">
                SOLICITAÇÃO ENVIADA VIA BOT ✅
              </p>
            )}
          </div>
        </section>

        {/* Action Buttons */}
        <section className="space-y-3">
          <Button
            data-testid="button-keys-free"
            onClick={() => window.open("https://t.me/freeproxyff17", "_blank")}
            className="w-full h-14 bg-[#00c44a] hover:bg-[#009e3c] text-white font-black text-base tracking-wider border-2 border-[#007a2e] shadow-[0_0_15px_rgba(0,200,80,0.25)] justify-start px-5"
          >
            <span className="mr-3 text-lg">💬</span> KEYS GRATIS FREE
          </Button>

          <Button
            data-testid="button-cert-antena"
            onClick={() => window.open("https://www.mediafire.com/file/u7nn7vgu5m4piob/HS%252BANTENA.pem/file", "_blank")}
            className="w-full h-14 bg-[#0f87ff] hover:bg-[#0068cc] text-white font-black text-base tracking-wider border-2 border-[#004d99] shadow-[0_0_15px_rgba(15,135,255,0.25)] justify-start px-5"
          >
            <span className="mr-3 text-lg">⬇</span> CERTIFICADO (HS ANTENA)
          </Button>

          <Button
            data-testid="button-cert-pescoco"
            onClick={() => window.open("https://www.mediafire.com/file/xqz0u0ontm4teel/HSPESCOC%25CC%25A7O.cer/file", "_blank")}
            className="w-full h-14 bg-[#8c2fff] hover:bg-[#6e1fcc] text-white font-black text-base tracking-wider border-2 border-[#5500aa] shadow-[0_0_15px_rgba(140,47,255,0.25)] justify-start px-5"
          >
            <span className="mr-3 text-lg">⬇</span> CERTIFICADO (HS PESCOÇO)
          </Button>
        </section>

        {/* Proxy Info Cards */}
        <section className="space-y-4 pb-6">
          <ProxyCard
            emoji="🎯"
            title="PROXY HS PESCOÇO"
            server="144.172.100.226"
            port="10099"
            accent="#ef4444"
          />
          <ProxyCard
            emoji="🔥"
            title="PROXY HS PESCOÇO + ANTENA"
            server="69.197.176.242"
            port="10065"
            accent="#f97316"
          />
        </section>
      </main>
    </div>
  );
}

function ProxyCard({
  emoji,
  title,
  server,
  port,
  accent,
}: {
  emoji: string;
  title: string;
  server: string;
  port: string;
  accent: string;
}) {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  function copy(text: string, field: string) {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 1500);
    });
  }

  return (
    <div className="bg-[#160000] border border-[#550000] rounded-xl p-4 shadow-[0_0_12px_rgba(255,0,0,0.08)] relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1 rounded-l-xl" style={{ background: accent }} />
      <h3 className="font-black text-[#ff6b6b] mb-3 flex items-center gap-2 text-sm tracking-wider uppercase pl-2">
        <span className="text-lg">{emoji}</span> {title}
      </h3>
      <div className="space-y-2 pl-2">
        <div className="flex items-center justify-between bg-[#0b0000] rounded-lg px-3 py-2 border border-[#330000]">
          <div>
            <span className="text-[9px] font-black text-[#ff5a5a]/60 tracking-widest uppercase block">SERVIDOR</span>
            <span className="text-sm font-mono text-white font-bold">{server}</span>
          </div>
          <button onClick={() => copy(server, "server")} className="text-[#550000] hover:text-primary transition-colors ml-3">
            {copiedField === "server" ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
        <div className="flex items-center justify-between bg-[#0b0000] rounded-lg px-3 py-2 border border-[#330000]">
          <div>
            <span className="text-[9px] font-black text-[#ff5a5a]/60 tracking-widest uppercase block">PORTA</span>
            <span className="text-sm font-mono text-white font-bold">{port}</span>
          </div>
          <button onClick={() => copy(port, "port")} className="text-[#550000] hover:text-primary transition-colors ml-3">
            {copiedField === "port" ? <CheckCircle className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
          </button>
        </div>
      </div>
    </div>
  );
}
