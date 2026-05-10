/**
 * /sifre-sifirla — Şifre sıfırlama bağlantısı talebi (M03).
 *
 * Email input + submit. Submit sonrası "gönderildi" mesajı; backend yok,
 * placeholder. Kullanıcı tekrar deneyebilir veya giriş'e dönebilir.
 */
import { useState, type FormEvent } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowLeft,
  CheckCircle,
  Envelope,
  PaperPlaneTilt,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Şifre sıfırla — Arsam" },
  {
    name: "description",
    content:
      "Arsam hesabının şifresini sıfırlamak için e-posta adresine bağlantı al.",
  },
];

export default function SifreSifirlaRoute() {
  const [email, setEmail] = useState("");
  const [gonderildi, setGonderildi] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    console.log("mock şifre sıfırlama isteği", { email });
    setGonderildi(true);
  }

  function tekrarGonder() {
    console.log("mock yeniden gönderme", { email });
    alert("Bağlantı tekrar gönderildi (mock).");
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Identity · Şifre Sıfırla
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
              Şifreni mi unuttun?
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              E-posta adresine, şifreni yenileyebileceğin bir bağlantı
              gönderelim.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
            {gonderildi ? (
              <div className="flex flex-col items-center text-center gap-3">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
                  <CheckCircle size={28} weight="duotone" />
                </div>
                <h2 className="font-serif text-xl font-light tracking-tight text-foreground">
                  E-posta gönderildi
                </h2>
                <p className="text-sm text-muted-foreground">
                  <strong className="font-medium text-foreground">
                    {email}
                  </strong>{" "}
                  adresine sıfırlama bağlantısı gönderdik. Gelen kutunu kontrol
                  et — birkaç dakika içinde gelmezse spam klasörüne bak.
                </p>
                <div className="mt-3 flex flex-col sm:flex-row gap-2 w-full">
                  <Button
                    type="button"
                    variant="outline"
                    onClick={tekrarGonder}
                    className="w-full min-h-[44px]"
                  >
                    Tekrar gönder
                  </Button>
                  <Button asChild className="w-full min-h-[44px]">
                    <Link to="/giris">Girişe dön</Link>
                  </Button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label
                    htmlFor="reset-email"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    E-posta
                  </label>
                  <div className="relative mt-1">
                    <Envelope
                      size={18}
                      weight="duotone"
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                    />
                    <input
                      id="reset-email"
                      type="email"
                      autoComplete="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="kayıtlı e-posta adresin"
                      className={cn(
                        "w-full min-h-[44px] rounded-xl border border-border bg-background",
                        "pl-10 pr-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                        "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                      )}
                    />
                  </div>
                </div>

                <Button type="submit" className="w-full min-h-[44px] gap-2">
                  <PaperPlaneTilt size={16} weight="bold" />
                  Sıfırlama bağlantısı gönder
                </Button>
              </form>
            )}
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            <Link
              to="/giris"
              className="inline-flex items-center gap-1.5 font-medium text-foreground underline-offset-4 hover:underline"
            >
              <ArrowLeft size={14} weight="bold" />
              Giriş sayfasına dön
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
