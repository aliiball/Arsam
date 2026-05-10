/**
 * /uye/destek/biletler — Üye ticket listesi (M10).
 *
 * - Tab: Açık | Yanıtlandı | Kapandı
 * - Kart liste: ticket no + başlık + son mesaj preview + tarih + durum badge
 * - "Yeni ticket" CTA — mock submit modal yerine basit prompt + alert
 */
import { useMemo, useState, type FormEvent } from "react";
import { Link, type MetaFunction } from "react-router";
import {
  ArrowRight,
  ChatCircleDots,
  CheckCircle,
  Plus,
  Tag,
  Ticket,
  X,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  MOCK_TICKETS,
  ticketStatusVariant,
} from "~/modules/support/lib/mock";
import type {
  Ticket as TicketT,
  TicketCategory,
  TicketStatus,
} from "~/modules/support/lib/types";

export const meta: MetaFunction = () => [
  { title: "Destek Taleplerim — Arsam" },
  {
    name: "description",
    content:
      "Açık ve geçmiş destek biletlerini takip et; ekibimizle yazışmalarını gör.",
  },
];

type TabKey = "Açık" | "Yanıtlandı" | "Kapandı";

const TABS: TabKey[] = ["Açık", "Yanıtlandı", "Kapandı"];

const KATEGORILER: TicketCategory[] = [
  "İlan",
  "Hesap",
  "Ödeme",
  "KYC",
  "Mesaj",
  "Diğer",
];

function formatDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(iso));
}

function lastMessagePreview(t: TicketT): string {
  const last = t.messages[t.messages.length - 1];
  if (!last) return "—";
  const prefix = last.sender === "agent" ? "Destek: " : "Sen: ";
  return `${prefix}${last.content}`;
}

export default function BiletlerRoute() {
  const [tab, setTab] = useState<TabKey>("Açık");
  const [items, setItems] = useState<TicketT[]>(MOCK_TICKETS);
  const [open, setOpen] = useState(false);

  const filtered = useMemo(
    () =>
      items
        .filter((t) => t.status === tab)
        .sort(
          (a, b) =>
            new Date(b.updated_at).getTime() -
            new Date(a.updated_at).getTime(),
        ),
    [items, tab],
  );

  function handleCreate(form: { subject: string; category: TicketCategory; body: string }) {
    const id = `tkt_local_${Date.now()}`;
    const number = `TKT-2026-${1000 + Math.floor(Math.random() * 999)}`;
    const now = new Date().toISOString();
    const next: TicketT = {
      ticket_id: id,
      ticket_number: number,
      subject: form.subject,
      category: form.category,
      status: "Açık",
      created_at: now,
      updated_at: now,
      messages: [
        {
          message_id: `tm_local_${Date.now()}`,
          sender: "user",
          content: form.body,
          sent_at: now,
        },
      ],
    };
    setItems((prev) => [next, ...prev]);
    setTab("Açık");
    setOpen(false);
    alert(`Ticket ${number} oluşturuldu (mock).`);
  }

  return (
    <>
      <Header />
      <main className="max-w-screen-2xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <header className="mb-6 sm:mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
              Support · M10
            </p>
            <h1 className="mt-2 font-serif text-3xl md:text-[42px] font-light tracking-tight text-foreground">
              Destek Taleplerim
            </h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Tüm destek yazışmalarını burada takip et.
            </p>
          </div>
          <Button
            type="button"
            onClick={() => setOpen(true)}
            className="gap-2 min-h-[44px]"
          >
            <Plus size={16} weight="bold" />
            Yeni ticket
          </Button>
        </header>

        {/* Tabs */}
        <div
          role="tablist"
          aria-label="Ticket durumu"
          className="mb-5 flex items-center gap-1 rounded-2xl border border-border bg-card p-1 w-full sm:w-fit"
        >
          {TABS.map((k) => {
            const count = items.filter((t) => t.status === k).length;
            return (
              <button
                key={k}
                role="tab"
                aria-selected={tab === k}
                onClick={() => setTab(k)}
                className={cn(
                  "flex-1 sm:flex-none min-h-[40px] px-3 sm:px-5 rounded-xl text-sm transition flex items-center justify-center gap-2",
                  tab === k
                    ? "bg-accent text-accent-foreground font-medium"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/60",
                )}
              >
                <span>{k}</span>
                <span
                  className={cn(
                    "inline-flex h-5 min-w-5 items-center justify-center rounded-full px-1.5 text-[10px] font-mono",
                    tab === k
                      ? "bg-accent-foreground/15"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Liste */}
        {filtered.length === 0 ? (
          <EmptyState tab={tab} onCreate={() => setOpen(true)} />
        ) : (
          <ul className="flex flex-col gap-3">
            {filtered.map((t) => (
              <li key={t.ticket_id}>
                <Link
                  to={`/uye/destek/biletler/${t.ticket_id}`}
                  className={cn(
                    "block rounded-2xl border border-border bg-card",
                    "px-4 py-4 sm:px-6 sm:py-5 transition",
                    "hover:bg-muted/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                  )}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                          {t.ticket_number}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground">
                          <Tag size={10} aria-hidden="true" />
                          {t.category}
                        </span>
                      </div>
                      <h3 className="mt-1.5 font-medium text-foreground text-base sm:text-lg">
                        {t.subject}
                      </h3>
                      <p className="mt-1.5 text-sm text-muted-foreground line-clamp-1">
                        {lastMessagePreview(t)}
                      </p>
                    </div>
                    <div className="flex items-center justify-between sm:flex-col sm:items-end gap-2 shrink-0">
                      <Badge variant={ticketStatusVariant(t.status)}>
                        {t.status}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {formatDate(t.updated_at)}
                      </span>
                    </div>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}

        {open ? <NewTicketDialog onClose={() => setOpen(false)} onSubmit={handleCreate} /> : null}
      </main>
      <Footer />
    </>
  );
}

function EmptyState({
  tab,
  onCreate,
}: {
  tab: TabKey;
  onCreate: () => void;
}) {
  const titles: Record<TabKey, string> = {
    Açık: "Açık ticket'ın yok",
    Yanıtlandı: "Yanıt bekleyen ticket yok",
    Kapandı: "Kapanmış ticket yok",
  };
  const descs: Record<TabKey, string> = {
    Açık: "Bir konuda yardıma ihtiyaç duyarsan ekibimize ticket aç.",
    Yanıtlandı: "Yanıtlanan ticket'ların burada görünür.",
    Kapandı: "Kapanmış ticket'lar referans için burada saklanır.",
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-10 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
        <Ticket size={24} weight="duotone" aria-hidden="true" />
      </div>
      <h2 className="mt-4 font-serif text-xl font-light text-foreground">
        {titles[tab]}
      </h2>
      <p className="mt-2 text-sm text-muted-foreground">{descs[tab]}</p>
      {tab === "Açık" ? (
        <Button onClick={onCreate} className="mt-5 gap-2 min-h-[44px]">
          <Plus size={16} weight="bold" />
          Yeni ticket aç
        </Button>
      ) : null}
    </div>
  );
}

function NewTicketDialog({
  onClose,
  onSubmit,
}: {
  onClose: () => void;
  onSubmit: (v: {
    subject: string;
    category: TicketCategory;
    body: string;
  }) => void;
}) {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState<TicketCategory>("Diğer");
  const [body, setBody] = useState("");
  const [pending, setPending] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!subject.trim() || !body.trim()) return;
    setPending(true);
    setTimeout(() => {
      onSubmit({ subject: subject.trim(), category, body: body.trim() });
      setPending(false);
    }, 250);
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Yeni ticket aç"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center"
    >
      <button
        type="button"
        aria-label="Kapat"
        onClick={onClose}
        className="absolute inset-0 bg-foreground/40 backdrop-blur-sm cursor-default"
      />
      <div className="relative w-full sm:max-w-lg max-h-[92vh] overflow-y-auto bg-card border border-border sm:rounded-2xl rounded-t-2xl shadow-xl">
        <div className="flex items-center justify-between px-5 py-4 border-b border-border">
          <h2 className="font-serif text-lg font-medium text-foreground">
            Yeni ticket
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground hover:bg-muted/60 transition"
          >
            <X size={20} weight="duotone" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 flex flex-col gap-4">
          <div>
            <label
              htmlFor="ticket-subject"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Konu
            </label>
            <input
              id="ticket-subject"
              required
              maxLength={120}
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder="Kısa bir başlık yaz"
              className={cn(
                "mt-1 w-full min-h-[44px] rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
          </div>

          <div>
            <label
              htmlFor="ticket-cat"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Kategori
            </label>
            <select
              id="ticket-cat"
              value={category}
              onChange={(e) => setCategory(e.target.value as TicketCategory)}
              className={cn(
                "mt-1 w-full min-h-[44px] rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            >
              {KATEGORILER.map((k) => (
                <option key={k} value={k}>
                  {k}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="ticket-body"
              className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground"
            >
              Açıklama
            </label>
            <textarea
              id="ticket-body"
              required
              maxLength={2000}
              rows={5}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              placeholder="Sorununu olabildiğince ayrıntılı anlat..."
              className={cn(
                "mt-1 w-full rounded-xl border border-border bg-background",
                "px-3 py-2 text-base text-foreground placeholder:text-muted-foreground resize-none",
                "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
              )}
            />
            <p className="mt-1 text-[11px] text-muted-foreground">
              {body.length} / 2000 karakter
            </p>
          </div>

          <div className="flex flex-col-reverse sm:flex-row gap-2 sm:justify-end pt-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="min-h-[44px]"
            >
              Vazgeç
            </Button>
            <Button
              type="submit"
              disabled={pending}
              className="gap-2 min-h-[44px]"
            >
              {pending ? "Gönderiliyor..." : "Ticket'ı aç"}
              {!pending ? <ArrowRight size={14} weight="bold" /> : null}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
