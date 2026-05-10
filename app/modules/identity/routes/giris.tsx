/**
 * /giris — Hesaba giriş sayfası (M03).
 *
 * Mobile-first ortalanmış kart (max-w-md). Email + şifre + "Beni hatırla"
 * + "Şifremi unuttum" link + sosyal login placeholder. Form submit
 * `preventDefault` + console.log + alert/redirect (backend yok).
 */
import { useState, type FormEvent } from "react";
import { Link, useNavigate, type MetaFunction } from "react-router";
import {
  Envelope,
  Eye,
  EyeSlash,
  GoogleLogo,
  AppleLogo,
  ArrowRight,
  Lock,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

export const meta: MetaFunction = () => [
  { title: "Giriş yap — Arsam" },
  {
    name: "description",
    content:
      "Arsam hesabına giriş yap; ilanlarını yönet, mesajlarını oku, doğrulamanı tamamla.",
  },
];

export default function GirisRoute() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [sifre, setSifre] = useState("");
  const [beniHatirla, setBeniHatirla] = useState(true);
  const [sifreGoster, setSifreGoster] = useState(false);
  const [isPending, setIsPending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);
    // Mock auth — backend yok
    console.log("mock giriş", { email, beniHatirla });
    setTimeout(() => {
      setIsPending(false);
      alert("Giriş başarılı (mock). Hesap sayfana yönlendiriliyorsun.");
      navigate("/uye/hesabim");
    }, 600);
  }

  function handleSocial(provider: "google" | "apple") {
    console.log("mock sosyal giriş", provider);
    alert(`${provider === "google" ? "Google" : "Apple"} ile giriş (mock).`);
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
        <div className="mx-auto w-full max-w-md">
          <div className="mb-8 text-center">
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Identity · Giriş
            </p>
            <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-light tracking-tight text-foreground">
              Hesabına gir
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Arsam hesabınla ilanlarını yönet, mesajlarını gör, favorilerini
              eşitle.
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-card shadow-sm p-5 sm:p-7">
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="giris-email"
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
                    id="giris-email"
                    type="email"
                    autoComplete="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ornek@arsam.com"
                    className={cn(
                      "w-full min-h-[44px] rounded-xl border border-border bg-background",
                      "pl-10 pr-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    )}
                  />
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between">
                  <label
                    htmlFor="giris-sifre"
                    className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    Şifre
                  </label>
                  <Link
                    to="/sifre-sifirla"
                    className="text-xs text-foreground underline-offset-4 hover:underline"
                  >
                    Şifremi unuttum
                  </Link>
                </div>
                <div className="relative mt-1">
                  <Lock
                    size={18}
                    weight="duotone"
                    aria-hidden="true"
                    className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground"
                  />
                  <input
                    id="giris-sifre"
                    type={sifreGoster ? "text" : "password"}
                    autoComplete="current-password"
                    required
                    minLength={8}
                    value={sifre}
                    onChange={(e) => setSifre(e.target.value)}
                    placeholder="En az 8 karakter"
                    className={cn(
                      "w-full min-h-[44px] rounded-xl border border-border bg-background",
                      "pl-10 pr-12 py-2 text-base text-foreground placeholder:text-muted-foreground",
                      "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                    )}
                  />
                  <button
                    type="button"
                    onClick={() => setSifreGoster((v) => !v)}
                    aria-label={
                      sifreGoster ? "Şifreyi gizle" : "Şifreyi göster"
                    }
                    className="absolute right-1 top-1/2 -translate-y-1/2 inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition"
                  >
                    {sifreGoster ? (
                      <EyeSlash size={18} weight="duotone" />
                    ) : (
                      <Eye size={18} weight="duotone" />
                    )}
                  </button>
                </div>
              </div>

              <label className="flex items-center gap-2 text-sm text-foreground select-none cursor-pointer min-h-[44px]">
                <input
                  type="checkbox"
                  checked={beniHatirla}
                  onChange={(e) => setBeniHatirla(e.target.checked)}
                  className="h-4 w-4 rounded border-border accent-foreground"
                />
                <span>Beni hatırla</span>
              </label>

              <Button
                type="submit"
                disabled={isPending}
                className="w-full min-h-[44px] gap-2"
              >
                {isPending ? "Giriş yapılıyor..." : "Giriş yap"}
                {!isPending && <ArrowRight size={16} weight="bold" />}
              </Button>
            </form>

            <div className="my-6 flex items-center gap-3">
              <span className="h-px flex-1 bg-border" />
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                veya
              </span>
              <span className="h-px flex-1 bg-border" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => handleSocial("google")}
                className="w-full min-h-[44px] gap-2"
              >
                <GoogleLogo size={18} weight="duotone" />
                Google ile devam et
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => handleSocial("apple")}
                className="w-full min-h-[44px] gap-2"
              >
                <AppleLogo size={18} weight="duotone" />
                Apple ile devam et
              </Button>
            </div>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Hesabın yok mu?{" "}
            <Link
              to="/kaydol"
              className="font-medium text-foreground underline-offset-4 hover:underline"
            >
              Kayıt ol
            </Link>
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
