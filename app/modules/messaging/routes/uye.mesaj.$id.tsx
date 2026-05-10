/**
 * /uye/mesaj/:id — Tek sohbet ekranı (M12).
 *
 * - Sticky üst bar: geri + avatar + ad + ilan başlığı + 3-nokta menü
 * - Mesaj baloncukları (sağ = kendi, sol = karşı taraf)
 * - Saat damgası + ek dosya/fotoğraf placeholder
 * - Sticky alt: text input + ekle ikon + gönder ikon
 * - 404: id yoksa
 * - Mobile: full-screen, üst bar sticky
 */
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import { Link, useNavigate, useParams, type MetaFunction } from "react-router";
import {
  ArrowLeft,
  CheckCircle,
  DotsThreeOutline,
  Envelope,
  Image as ImageIcon,
  Paperclip,
  PaperPlaneRight,
  WarningCircle,
} from "@phosphor-icons/react/dist/ssr";

import Footer from "~/shared/components/Footer";
import Header from "~/shared/components/Header";
import { Button } from "~/shared/components/ui/button";
import { cn } from "~/shared/lib/utils";

import {
  getConversation,
  getMessagesByConversation,
} from "~/modules/messaging/lib/mock";
import type { Message } from "~/modules/messaging/lib/types";

export const meta: MetaFunction = () => [
  { title: "Sohbet — Arsam" },
  {
    name: "description",
    content: "Arsam sohbet ekranı: alıcı ve satıcı arasında doğrudan mesajlaşma.",
  },
];

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() ?? "").join("") || "?";
}

function formatTime(iso: string): string {
  return new Intl.DateTimeFormat("tr-TR", {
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

export default function MesajRoute() {
  const { id } = useParams();
  const navigate = useNavigate();
  const conversation = id ? getConversation(id) : undefined;
  const initialMessages: Message[] = useMemo(
    () => (id ? getMessagesByConversation(id) : []),
    [id],
  );

  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [draft, setDraft] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setMessages(initialMessages);
  }, [initialMessages]);

  useEffect(() => {
    listRef.current?.scrollTo({
      top: listRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length]);

  if (!conversation || !id) {
    return <NotFound />;
  }

  function handleSend(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const trimmed = draft.trim();
    if (trimmed.length === 0) return;
    const next: Message = {
      message_id: `msg_local_${Date.now()}`,
      conversation_id: id!,
      sender: "me",
      content: trimmed,
      sent_at: new Date().toISOString(),
      read: false,
    };
    setMessages((prev) => [...prev, next]);
    setDraft("");
  }

  function handleAction(action: "archive" | "block" | "report") {
    setMenuOpen(false);
    const labels: Record<typeof action, string> = {
      archive: "Sohbet arşive taşındı (mock)",
      block: "Kullanıcı engellendi (mock)",
      report: "Şikayet alındı, ekibimiz inceleyecek (mock)",
    };
    console.log("messaging mock action", { action, conversation_id: id });
    alert(labels[action]);
    if (action !== "report") {
      navigate("/uye/gelen-kutusu");
    }
  }

  // Mesajları gün ayraçlarıyla grupla
  const grouped = groupByDay(messages);

  return (
    <>
      <Header />
      <main className="max-w-screen-md mx-auto px-0 sm:px-6 py-0 sm:py-6">
        <div className="flex flex-col h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-7.5rem)] sm:rounded-2xl sm:border sm:border-border sm:bg-card sm:overflow-hidden">
          {/* Sticky üst bar */}
          <div className="sticky top-14 z-20 bg-card border-b border-border px-3 sm:px-4 py-2 sm:py-3">
            <div className="flex items-center gap-2 sm:gap-3">
              <Link
                to="/uye/gelen-kutusu"
                aria-label="Geri"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground hover:bg-muted/60 transition"
              >
                <ArrowLeft size={20} weight="duotone" />
              </Link>

              <div
                aria-hidden="true"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-accent text-accent-foreground text-xs font-medium"
              >
                {initialsOf(conversation.participant_name)}
              </div>

              <div className="min-w-0 flex-1">
                <p className="truncate text-sm sm:text-base font-medium text-foreground">
                  {conversation.participant_name}
                </p>
                {conversation.listing_title ? (
                  <Link
                    to={`/ilan/${conversation.listing_id ?? ""}`}
                    className="truncate block text-[11px] sm:text-xs text-muted-foreground hover:text-foreground hover:underline underline-offset-4"
                  >
                    {conversation.listing_title}
                  </Link>
                ) : null}
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setMenuOpen((v) => !v)}
                  aria-label="Sohbet seçenekleri"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-foreground hover:bg-muted/60 transition"
                >
                  <DotsThreeOutline size={20} weight="duotone" />
                </button>

                {menuOpen ? (
                  <div
                    role="menu"
                    className="absolute right-0 top-12 w-56 rounded-xl border border-border bg-card shadow-lg overflow-hidden z-30"
                  >
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleAction("archive")}
                      className="flex w-full items-center gap-2 px-3 py-3 text-sm text-foreground hover:bg-muted/60 transition text-left"
                    >
                      Sohbeti arşivle
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleAction("block")}
                      className="flex w-full items-center gap-2 px-3 py-3 text-sm text-foreground hover:bg-muted/60 transition text-left border-t border-border"
                    >
                      Kullanıcıyı engelle
                    </button>
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => handleAction("report")}
                      className="flex w-full items-center gap-2 px-3 py-3 text-sm text-foreground hover:bg-muted/60 transition text-left border-t border-border"
                    >
                      <WarningCircle size={14} weight="duotone" aria-hidden="true" />
                      Sohbeti şikayet et
                    </button>
                  </div>
                ) : null}
              </div>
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
                        "flex",
                        m.sender === "me" ? "justify-end" : "justify-start",
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[80%] sm:max-w-[70%] rounded-2xl px-3.5 py-2 text-sm",
                          m.sender === "me"
                            ? "bg-accent text-accent-foreground rounded-br-sm"
                            : "bg-card border border-border text-foreground rounded-bl-sm",
                        )}
                      >
                        <p className="whitespace-pre-wrap break-words">
                          {m.content}
                        </p>

                        {m.attachments && m.attachments.length > 0 ? (
                          <ul className="mt-2 flex flex-col gap-1.5">
                            {m.attachments.map((att, idx) => (
                              <li
                                key={idx}
                                className={cn(
                                  "flex items-center gap-2 rounded-xl px-2.5 py-2",
                                  m.sender === "me"
                                    ? "bg-accent-foreground/10"
                                    : "bg-muted/60",
                                )}
                              >
                                {att.type === "image" ? (
                                  <ImageIcon
                                    size={14}
                                    weight="duotone"
                                    aria-hidden="true"
                                  />
                                ) : (
                                  <Paperclip
                                    size={14}
                                    weight="duotone"
                                    aria-hidden="true"
                                  />
                                )}
                                <span className="truncate text-xs">
                                  {att.name}
                                </span>
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <div
                          className={cn(
                            "mt-1 flex items-center gap-1 text-[10px]",
                            m.sender === "me"
                              ? "justify-end text-accent-foreground/70"
                              : "text-muted-foreground",
                          )}
                        >
                          <span>{formatTime(m.sent_at)}</span>
                          {m.sender === "me" && m.read ? (
                            <CheckCircle size={12} aria-hidden="true" />
                          ) : null}
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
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
              <label htmlFor="msg-input" className="sr-only">
                Mesaj yaz
              </label>
              <textarea
                id="msg-input"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    e.currentTarget.form?.requestSubmit();
                  }
                }}
                rows={1}
                placeholder="Mesaj yaz..."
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
            <p className="mt-1.5 px-1 text-[10px] text-muted-foreground">
              Enter ile gönder · Shift + Enter ile satır atla
            </p>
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
            <Envelope size={24} weight="duotone" aria-hidden="true" />
          </div>
          <h1 className="mt-4 font-serif text-2xl font-light text-foreground">
            Sohbet bulunamadı
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            Aradığın sohbet silinmiş veya hiç var olmamış olabilir.
          </p>
          <div className="mt-6">
            <Link
              to="/uye/gelen-kutusu"
              className="inline-flex items-center gap-2 rounded-xl bg-accent text-accent-foreground px-4 py-2.5 text-sm font-medium hover:opacity-90 transition min-h-[44px]"
            >
              <ArrowLeft size={16} weight="bold" />
              Mesaj kutusuna dön
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}

function groupByDay(messages: Message[]): { day: string; items: Message[] }[] {
  const out: { day: string; items: Message[] }[] = [];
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
