/**
 * /uye/destek/biletler/:id — Ticket sohbet ekranı (M10).
 *
 * - Üst bar: ticket no + başlık + durum badge + Kapat buton (açıksa)
 * - Sohbet: kullanıcı (sağ, accent) vs ajan (sol, card)
 * - Ajan mesajı yanında ajan adı + zaman
 * - Sticky alt: text input + dosya ekle + gönder
 * - 404: id yoksa
 */
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, type MetaFunction } from "react-router";
import {
  ArrowLeft,
  CheckCircle,
  Headset,
  Paperclip,
  PaperPlaneRight,
  Tag,
  Ticket,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Badge } from "~/shared/components/ui/badge";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getTicketById,
  ticketStatusVariant,
} from "~/modules/support/lib/mock";
import type {
  Ticket as TicketT,
  TicketMessage,
} from "~/modules/support/lib/types";

export const meta: MetaFunction = () => [
  { title: "Destek Talebi — Arsam" },
  {
    name: "description",
    content:
      "Destek bileti sohbet ekranı: ekibimizle yazışmaları takip et, mesaj gönder.",
  },
];

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatFullDate(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date(iso));
}

function formatDayLabel(iso: string, now: Date = new Date()): string {
  const d = new Date(iso);
  const sameDay =
    d.getFullYear() === now.getFullYear() &&
    d.getMonth() === now.getMonth() &&
    d.getDate() === now.getDate();
  if (sameDay) return "Bugün";
  const yest = new Date(now);
  yest.setDate(now.getDate() - 1);
  const sameYesterday =
    d.getFullYear() === yest.getFullYear() &&
    d.getMonth() === yest.getMonth() &&
    d.getDate() === yest.getDate();
  if (sameYesterday) return "Dün";
  return new Intl.DateTimeFormat("tr-TR", {
    day: "2-digit",
    month: "long",
    year: "numeric",
  }).format(d);
}

export default function BiletDetayRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const initial = id ? getTicketById(id) : undefined;

  const [ticket, setTicket] = useState<TicketT | undefined>(initial);
  const [draft, setDraft] = useState("");
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTicket(initial);
  }, [initial]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [ticket?.messages.length]);

  if (!ticket) return <NotFound />;

  function handleSend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!ticket) return;
    const trimmed = draft.trim();
    if (trimmed.length === 0) return;
    const newMsg: TicketMessage = {
      message_id: `tm_local_${Date.now()}`,
      sender: "user",
      content: trimmed,
      sent_at: new Date().toISOString(),
    };
    setTicket({
      ...ticket,
      messages: [...ticket.messages, newMsg],
      updated_at: newMsg.sent_at,
      status: ticket.status === "Kapandı" ? "Açık" : ticket.status,
    });
    setDraft("");
  }

  function handleClose() {
    if (!ticket) return;
    if (
      !window.confirm(
        "Bu ticket'ı kapatmak istediğinden emin misin? Kapanmış ticket'a yeni mesaj atınca yeniden açılır.",
      )
    )
      return;
    setTicket({
      ...ticket,
      status: "Kapandı",
      updated_at: new Date().toISOString(),
    });
  }

  const grouped = useMemo(() => groupByDay(ticket.messages), [ticket.messages]);

  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-0 sm:px-6 py-0 sm:py-6">
        <div className="flex flex-col h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-7.5rem)] sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:overflow-hidden">
          {/* Üst bar */}
          <div className="sticky top-14 z-20 bg-card border-b border-border px-3 sm:px-4 py-3">
            <div className="flex items-start gap-2 sm:gap-3">
              <Link
                to="/uye/destek/biletler"
                aria-label="Geri"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-foreground hover:bg-muted/60 transition"
              >
                <ArrowLeft size={20} weight="duotone" />
              </Link>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    {ticket.ticket_number}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full border border-border bg-background px-2 py-0.5 text-[10px] text-muted-foreground">
                    <Tag size={10} aria-hidden="true" />
                    {ticket.category}
                  </span>
                  <Badge variant={ticketStatusVariant(ticket.status)}>
                    {ticket.status}
                  </Badge>
                </div>
                <h1 className="mt-1 font-medium text-foreground text-sm sm:text-base line-clamp-2">
                  {ticket.subject}
                </h1>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  Açıldı: {formatFullDate(ticket.created_at)}
                </p>
              </div>
              {ticket.status !== "Kapandı" ? (
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleClose}
                  className="hidden sm:inline-flex shrink-0 min-h-[44px]"
                >
                  Kapat
                </Button>
              ) : null}
            </div>
          </div>

          {/* Mesaj listesi */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto px-3 sm:px-4 py-4 bg-background"
          >
            {grouped.map((g) => (
              <div key={g.day} className="mb-2">
                <div className="my-3 flex items-center gap-3">
                  <span className="h-px flex-1 bg-border" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                    {g.day}
                  </span>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <ul className="flex flex-col gap-2">
                  {g.items.map((m) => (
                    <li
                      key={m.message_id}
                      className={cn(
                        "flex gap-2",
                        m.sender === "user"
                          ? "justify-end"
                          : "justify-start",
                      )}
                    >
                      {m.sender === "agent" ? (
                        <span
                          aria-hidden="true"
                          className="hidden sm:flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-muted text-foreground self-end"
                        >
                          <Headset
                            size={16}
                            weight="duotone"
                            aria-hidden="true"
                          />
                        </span>
                      ) : null}
                      <div
                        className={cn(
                          "max-w-[80%] sm:max-w-[70%] rounded-2xl px-3.5 py-2.5",
                          m.sender === "user"
                            ? "bg-accent text-accent-foreground rounded-br-sm"
                            : "bg-card border border-border text-foreground rounded-bl-sm",
                        )}
                      >
                        {m.sender === "agent" && m.agent_name ? (
                          <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                            {m.agent_name}
                          </p>
                        ) : null}
                        <p className="whitespace-pre-wrap break-words text-sm">
                          {m.content}
                        </p>
                        <p
                          className={cn(
                            "mt-1 text-[10px]",
                            m.sender === "user"
                              ? "text-accent-foreground/70 text-right"
                              : "text-muted-foreground",
                          )}
                        >
                          {formatTime(m.sent_at)}
                        </p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {ticket.status === "Kapandı" ? (
              <div className="mt-4 rounded-2xl border border-border bg-card px-4 py-3 text-sm text-muted-foreground flex items-center gap-2">
                <CheckCircle size={16} weight="duotone" aria-hidden="true" />
                Bu ticket kapatıldı. Yeni mesaj gönderirsen ticket otomatik
                olarak yeniden açılır.
              </div>
            ) : null}
          </div>

          {/* Sticky alt input */}
          <form
            onSubmit={handleSend}
            className="sticky bottom-0 bg-card border-t border-border px-3 sm:px-4 py-2 sm:py-3"
          >
            <div className="flex items-end gap-2">
              <button
                type="button"
                aria-label="Dosya ekle"
                onClick={() =>
                  alert("Dosya/fotoğraf ekleme henüz aktif değil (mock).")
                }
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-muted-foreground hover:text-foreground hover:bg-muted/60 transition"
              >
                <Paperclip size={20} weight="duotone" />
              </button>
              <label htmlFor="ticket-input" className="sr-only">
                Mesaj yaz
              </label>
              <textarea
                id="ticket-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                rows={1}
                placeholder={
                  ticket.status === "Kapandı"
                    ? "Yanıt yaz, ticket otomatik açılsın..."
                    : "Yanıtını yaz..."
                }
                className={cn(
                  "flex-1 min-h-[44px] max-h-32 resize-none rounded-xl border border-border bg-background",
                  "px-3 py-2.5 text-sm text-foreground placeholder:text-muted-foreground",
                  "focus:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2",
                )}
              />
              <Button
                type="submit"
                size="icon"
                aria-label="Mesajı gönder"
                disabled={draft.trim().length === 0}
                className="shrink-0 h-11 w-11"
              >
                <PaperPlaneRight size={18} weight="duotone" />
              </Button>
            </div>
            {ticket.status !== "Kapandı" ? (
              <div className="mt-2 sm:hidden">
                <button
                  type="button"
                  onClick={handleClose}
                  className="text-xs text-muted-foreground hover:text-foreground underline-offset-4 hover:underline"
                >
                  Bu ticket'ı kapat
                </button>
              </div>
            ) : null}
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
}

function NotFound() {
  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-4 sm:px-6 py-16 sm:py-24">
        <div className="rounded-2xl border border-border bg-card p-10 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted text-foreground">
            <Ticket size={24} weight="duotone" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-light text-foreground">
            Ticket bulunamadı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Aradığın destek bileti silinmiş veya hiç var olmamış olabilir.
          </p>
          <Link
            to="/uye/destek/biletler"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
          >
            <ArrowLeft size={16} weight="bold" />
            Ticket listesine dön
          </Link>
        </div>
      </main>
      <Footer />
    </>
  );
}

function groupByDay(messages: TicketMessage[]) {
  const out: { day: string; items: TicketMessage[] }[] = [];
  for (const m of messages) {
    const day = formatDayLabel(m.sent_at);
    const last = out[out.length - 1];
    if (last && last.day === day) {
      last.items.push(m);
    } else {
      out.push({ day, items: [m] });
    }
  }
  return out;
}
