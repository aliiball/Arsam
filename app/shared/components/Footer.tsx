import { Link } from "react-router";

const FOOTER_SECTIONS: { title: string; links: { to: string; label: string }[] }[] = [
  {
    title: "Keşfet",
    links: [
      { to: "/ilan", label: "Tüm ilanlar" },
      { to: "/harita", label: "Harita araması" },
      { to: "/kesfet", label: "Keşfet" },
      { to: "/blog", label: "Blog & Rehber" },
    ],
  },
  {
    title: "Hesap",
    links: [
      { to: "/giris", label: "Giriş" },
      { to: "/kaydol", label: "Kayıt ol" },
      { to: "/uye/ilanlarim", label: "İlanlarım" },
      { to: "/uye/favorilerim", label: "Favorilerim" },
    ],
  },
  {
    title: "Yardım",
    links: [
      { to: "/destek", label: "Destek merkezi" },
      { to: "/sss", label: "Sıkça sorulan sorular" },
      { to: "/iletisim", label: "İletişim" },
      { to: "/itiraz", label: "İtiraz / Şikayet" },
    ],
  },
  {
    title: "Yasal",
    links: [
      { to: "/privacy", label: "Gizlilik politikası" },
      { to: "/terms", label: "Kullanım koşulları" },
      { to: "/aydinlatma", label: "KVKK aydınlatma" },
      { to: "/iz-sil", label: "Verilerimi sil" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-16 border-t border-border bg-card/40">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 sm:py-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2">
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                Emlak
              </span>
              <span className="font-serif text-lg font-medium text-foreground">
                Arsam
              </span>
            </Link>
            <p className="mt-3 text-sm text-muted-foreground max-w-xs">
              Türkiye'nin emlak için en zengin platformu. Satılık, kiralık,
              proje, harita araması — tek yerde.
            </p>
          </div>

          {FOOTER_SECTIONS.map((section) => (
            <div key={section.title}>
              <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                {section.title}
              </p>
              <ul className="mt-3 space-y-2">
                {section.links.map((link) => (
                  <li key={link.to}>
                    <Link
                      to={link.to}
                      className="text-sm text-foreground/80 hover:text-foreground transition"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 pt-6 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
            © {year} Arsam · Tüm hakları saklıdır
          </p>
          <p className="text-xs text-muted-foreground">
            Mobile-first · Erişilebilir · Türkçe
          </p>
        </div>
      </div>
    </footer>
  );
}
