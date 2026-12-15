"use client";

import { useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { signIn, getSession } from "next-auth/react";
import PageIntro from "@/components/PageIntro";
import StatusBanner from "@/components/StatusBanner";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { Dictionary } from "@/lib/i18n/dictionaries";

function SocialLoginButton({ provider, label, dict, callbackUrl }: { provider: string; label: string; dict: Dictionary; callbackUrl: string }) {
  const icons: Record<string, React.ReactNode> = {
    google: (
      <svg width="18" height="18" viewBox="0 0 24 24">
        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-1 .67-2.28 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 12-4.53z" fill="#EA4335" />
      </svg>
    ),
    facebook: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
    apple: (
      <svg width="18" height="18" viewBox="0 0 24 24" fill="white">
        <path d="M17.057 1.293c.854-.984 1.428-2.35 1.272-3.71.055-.008.204-.012.356-.012 1.168 0 2.235.452 2.923 1.18.847.818 1.48 2.054 1.348 3.36-.023.238-.13.5-.23.75-.43.918-.945 1.734-1.504 2.503M18.877 8.35c.10.05 1.18 1.14 1.18 2.04 0 .046-.02.433-.04.475-.76 2.37-2.91 5.92-5.46 5.92-1.12 0-2.12-.59-3.23-.59-1.2 0-2.36.63-3.48.63-2.52 0-5.37-3.83-5.37-7.42 0-2.3.8-4.43 2.13-5.83 1.12-1.18 2.63-1.85 4.13-1.85 1.3 0 2.45.54 3.46.54 1.1 0 2.22-.54 3.66-.54 1.44 0 2.76.71 3.56 1.85z" />
      </svg>
    ),
  };

  const brandColors: Record<string, { bg: string; text: string; border: string }> = {
    google: { bg: "#fff", text: "#3c4043", border: "#dadce0" },
    facebook: { bg: "#0866FF", text: "#fff", border: "#0866FF" },
    apple: { bg: "#000", text: "#fff", border: "#000" },
  };

  const style = brandColors[provider];

  return (
    <button
      onClick={() => signIn(provider, { callbackUrl })}
      style={{
        background: style.bg,
        color: style.text,
        borderColor: style.border,
      }}
      className={`btn social-btn btn-outline${provider === "google" ? " social-btn--google" : ""}`}
      type="button"
    >
      <span style={{ display: "flex", alignItems: "center" }}>{icons[provider]}</span>
      <span>{dict.auth.login.continueWith} {label}</span>
    </button>
  );
}

// Maps the raw error identifier NextAuth/our credentials callback returns
// (mixed casing: PascalCase for OAuth errors, snake_case for our own
// CredentialsSignin sub-codes) to a key in dict.auth.login.errors — so the
// displayed message is always in the user's language, not hardcoded English.
const ERROR_CODE_TO_KEY: Record<string, keyof Dictionary["auth"]["login"]["errors"]> = {
  CredentialsSignin: "credentialsSignin",
  // NextAuth v5's own CredentialsSignin error sets code to the literal
  // "credentials" (not the class name) when authorize() just returns null —
  // our subclasses (AccountLockedError etc.) override it with a specific
  // code instead, which is why those still match their own keys below.
  credentials: "credentialsSignin",
  AccountNotLinked: "accountNotLinked",
  AccessDenied: "accessDenied",
  OAuthCallbackError: "oauthCallbackError",
  EmailNotVerified: "emailNotVerified",
  email_not_verified: "emailNotVerified",
  AccountLocked: "accountLocked",
  account_locked: "accountLocked",
  totp_required: "totpRequired",
  totp_invalid: "totpInvalid",
  rate_limited: "rateLimited",
  unexpected: "unexpected",
};

function errorMessageFor(code: string, dict: Dictionary): string {
  const key = ERROR_CODE_TO_KEY[code];
  return dict.auth.login.errors[key ?? "generic"];
}

function isEmailNotVerified(code: string): boolean {
  return code === "EmailNotVerified" || code === "email_not_verified";
}

function formatDuration(ms: number, lang: string): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  if (lang === "bg") {
    if (minutes > 0) return `${minutes} мин ${seconds.toString().padStart(2, "0")} сек`;
    return `${seconds} сек`;
  }
  if (minutes > 0) return `${minutes}m ${seconds.toString().padStart(2, "0")}s`;
  return `${seconds}s`;
}

export default function LoginPage() {
  const { dict, language } = useLanguage();
  const searchParams = useSearchParams();
  const callbackUrl = searchParams.get("callbackUrl");

  const [availableProviders, setAvailableProviders] = useState<string[]>([]);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [totpRequired, setTotpRequired] = useState(false);
  const [resendState, setResendState] = useState<"idle" | "sending" | "sent">("idle");
  // The raw code, not the display string — so the message re-resolves in the
  // right language if the user switches languages while it's showing, and so
  // the "resend verification" UI below can check the code instead of
  // comparing translated text against a hardcoded English reference.
  const [errorCode, setErrorCode] = useState(searchParams.get("error") ?? "");
  const error = errorCode ? errorMessageFor(errorCode, dict) : "";
  const [loading, setLoading] = useState(false);
  const [lockoutRemainingMs, setLockoutRemainingMs] = useState<number | null>(null);
  const router = useRouter();

  useEffect(() => {
    fetch("/api/available-providers").then(r => r.json()).then(setAvailableProviders).catch(() => {});
  }, []);

  // Reached zero — bail out during render rather than in an effect. The
  // guard checks the exact state being reset, so it self-terminates after
  // one corrective render instead of looping.
  if (lockoutRemainingMs !== null && lockoutRemainingMs <= 0) {
    setLockoutRemainingMs(null);
  }

  // Tick the lockout countdown every second
  useEffect(() => {
    if (lockoutRemainingMs === null || lockoutRemainingMs <= 0) return;
    const id = setTimeout(() => setLockoutRemainingMs((ms) => (ms ?? 0) - 1000), 1000);
    return () => clearTimeout(id);
  }, [lockoutRemainingMs]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorCode("");
    setLoading(true);

    try {
      const result = await signIn("credentials", {
        email,
        password,
        totp: totp || undefined,
        redirect: false,
      });

      if (result?.error) {
        // NextAuth v5 surfaces our custom CredentialsSignin `code`
        // (email_not_verified, totp_required, account_locked, …) in
        // result.code; result.error is the generic "CredentialsSignin".
        // Prefer the specific code so the user sees the right guidance.
        const reason = (result as { code?: string }).code || result.error || "CredentialsSignin";
        setErrorCode(reason);
        setResendState("idle");

        // Server told us a TOTP is required or the one we sent was wrong.
        if (reason === "totp_required" || reason === "totp_invalid") {
          setTotpRequired(true);
          // Clear only the code, not the password, so the user can retry.
          setTotp("");
        }

        // If the account is locked, query remaining time so we can show a countdown
        if (reason === "account_locked" || reason === "AccountLocked") {
          try {
            const res = await fetch("/api/auth/lockout-status", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ email }),
            });
            const data = await res.json();
            if (data.locked && typeof data.remainingMs === "number") {
              setLockoutRemainingMs(data.remainingMs);
            }
          } catch { /* ignore */ }
        }
      } else {
        if (callbackUrl) {
          router.push(callbackUrl);
        } else {
          const session = await getSession();
          router.push(session?.user?.role === "ADMIN" ? "/admin/dashboard" : "/book/online");
        }
        router.refresh();
      }
    } catch {
      setErrorCode("unexpected");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-shell">
      <div className="auth-card">
        <PageIntro
          align="left"
          eyebrow={dict.userMenu.login}
          title={dict.auth.login.title}
          subtitle={language === "bg" ? "Влезте в профила си, за да управлявате часове и документи." : "Sign in to manage appointments, records, and secure clinical communication."}
          className="page-intro--left"
        />

        {error ? (
          <StatusBanner variant="error" focus style={{ display: "grid", gap: "0.6rem" }}>
            <strong>{error}</strong>
            {lockoutRemainingMs !== null && lockoutRemainingMs > 0 && (
              <span style={{ fontSize: "0.875rem" }}>
                {language === "bg"
                  ? `Опитайте отново след ${formatDuration(lockoutRemainingMs, language)}.`
                  : `Try again in ${formatDuration(lockoutRemainingMs, language)}.`}
                {" "}
                <Link href="/forgot-password" className="inline-link" style={{ color: "inherit", textDecoration: "underline" }}>
                  {language === "bg" ? "Или нулирайте паролата си." : "Or reset your password."}
                </Link>
              </span>
            )}
            {isEmailNotVerified(errorCode) && (
              resendState === "sent" ? (
                <span style={{ fontSize: "0.875rem" }}>
                  {language === "bg" ? "Нова връзка е изпратена. Проверете пощата си." : "A new verification link has been sent. Check your inbox."}
                </span>
              ) : (
                <button
                  type="button"
                  onClick={async () => {
                    setResendState("sending");
                    try {
                      await fetch("/api/auth/resend-verification", {
                        method: "POST",
                        headers: { "Content-Type": "application/json" },
                        body: JSON.stringify({ email }),
                      });
                    } catch { /* ignore */ }
                    setResendState("sent");
                  }}
                  disabled={resendState === "sending"}
                  style={{ fontSize: "0.875rem", background: "none", border: "none", padding: 0, color: "inherit", textDecoration: "underline", cursor: "pointer", textAlign: "left" }}
                >
                  {resendState === "sending"
                    ? (language === "bg" ? "Изпращане…" : "Sending…")
                    : (language === "bg" ? "Изпрати нова връзка за потвърждение" : "Resend verification link")}
                </button>
              )
            )}
          </StatusBanner>
        ) : null}

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="field">
            <label htmlFor="login-email">{dict.auth.login.email}</label>
            <input
              id="login-email"
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              placeholder="email@example.com"
              autoComplete="email"
            />
          </div>
          <div className="field">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <label htmlFor="login-password">{dict.auth.login.password}</label>
              <Link
                href="/forgot-password"
                className="inline-link"
                style={{ fontSize: "0.8rem", color: "var(--primary-teal)", fontWeight: 600 }}
              >
                {dict.auth.login.forgotPassword}
              </Link>
            </div>
            <input
              id="login-password"
              type="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          {totpRequired && (
            <div className="field">
              <label htmlFor="login-totp">
                {language === "bg" ? "ДВУФАКТОРЕН КОД" : "AUTHENTICATION CODE"}
              </label>
              <input
                id="login-totp"
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={10}
                value={totp}
                onChange={(e) => setTotp(e.target.value)}
                placeholder="123456"
                required
                autoFocus
              />
              <span className="helper-text">
                {language === "bg"
                  ? "Въведете 6-цифрения код от вашето приложение или резервен код."
                  : "Enter the 6-digit code from your authenticator app, or a backup code."}
              </span>
            </div>
          )}
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? dict.auth.login.submitting : dict.auth.login.btn}
          </button>
        </form>

        {availableProviders.length > 0 && (
          <>
            <div className="auth-divider">{dict.auth.login.or}</div>
            <div className="social-stack">
              {availableProviders.includes("google") && <SocialLoginButton provider="google" label="Google" dict={dict} callbackUrl={callbackUrl ?? "/auth/redirect"} />}
              {availableProviders.includes("facebook") && <SocialLoginButton provider="facebook" label="Facebook" dict={dict} callbackUrl={callbackUrl ?? "/auth/redirect"} />}
              {availableProviders.includes("apple") && <SocialLoginButton provider="apple" label="Apple ID" dict={dict} callbackUrl={callbackUrl ?? "/auth/redirect"} />}
            </div>
          </>
        )}

        <p className="text-muted">
          {dict.auth.login.noAccount}{" "}
          <Link href="/register" className="inline-link" style={{ color: "var(--primary-teal)", fontWeight: 700 }}>
            {dict.auth.login.registerLink}
          </Link>
        </p>
      </div>
    </div>
  );
}
