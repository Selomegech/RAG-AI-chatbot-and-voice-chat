import React from "react";

/* ── Google Calendar ── */
export const GoogleCalendarIcon: React.FC<{ size?: number }> = ({
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="18" rx="2" fill="#4285F4" />
    <rect x="3" y="4" width="18" height="5" rx="2" fill="#1967D2" />
    <rect x="7" y="11" width="3" height="3" rx="0.5" fill="#ffffff" />
    <rect x="7" y="15" width="3" height="3" rx="0.5" fill="#ffffff" />
    <rect x="11" y="11" width="3" height="3" rx="0.5" fill="#ffffff" />
    <rect x="11" y="15" width="3" height="3" rx="0.5" fill="#ffffff" />
    <rect x="15" y="11" width="3" height="3" rx="0.5" fill="#ffffff" />
    <line x1="8" y1="2" x2="8" y2="6" stroke="#1967D2" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="16" y1="2" x2="16" y2="6" stroke="#1967D2" strokeWidth="1.5" strokeLinecap="round" />
  </svg>
);

/* ── Gmail ── */
export const GmailIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="2" y="4" width="20" height="16" rx="2" fill="#F2F2F2" />
    <path d="M2 6l10 7 10-7" fill="none" stroke="#EA4335" strokeWidth="1.8" />
    <rect x="2" y="4" width="3" height="16" fill="#4285F4" />
    <rect x="19" y="4" width="3" height="16" fill="#4285F4" />
    <path d="M2 4l10 8 10-8" fill="none" stroke="#EA4335" strokeWidth="2" />
  </svg>
);

/* ── Google Sheets ── */
export const GoogleSheetsIcon: React.FC<{ size?: number }> = ({
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="4" y="2" width="16" height="20" rx="2" fill="#0F9D58" />
    <rect x="7" y="6" width="10" height="12" rx="1" fill="#ffffff" />
    <line x1="12" y1="6" x2="12" y2="18" stroke="#0F9D58" strokeWidth="0.8" />
    <line x1="7" y1="10" x2="17" y2="10" stroke="#0F9D58" strokeWidth="0.8" />
    <line x1="7" y1="14" x2="17" y2="14" stroke="#0F9D58" strokeWidth="0.8" />
  </svg>
);

/* ── Supabase ── */
export const SupabaseIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M13.5 21.5c-.4.6-1.4.2-1.4-.5V14h8.3c.9 0 1.4 1 .8 1.7L13.5 21.5z"
      fill="#3ECF8E"
    />
    <path
      d="M13.5 21.5c-.4.6-1.4.2-1.4-.5V14h8.3c.9 0 1.4 1 .8 1.7L13.5 21.5z"
      fill="url(#sb-grad)"
      opacity="0.2"
    />
    <path
      d="M10.5 2.5c.4-.6 1.4-.2 1.4.5V10H3.6c-.9 0-1.4-1-.8-1.7L10.5 2.5z"
      fill="#3ECF8E"
    />
    <defs>
      <linearGradient id="sb-grad" x1="12" y1="14" x2="12" y2="22">
        <stop stopColor="#3ECF8E" />
        <stop offset="1" stopColor="#0C8C5E" />
      </linearGradient>
    </defs>
  </svg>
);

/* ── Gemini ── */
export const GeminiIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path
      d="M12 2C12 2 15 8 18 12C15 16 12 22 12 22C12 22 9 16 6 12C9 8 12 2 12 2Z"
      fill="#8B5CF6"
    />
    <path
      d="M12 6C12 6 14 9 16 12C14 15 12 18 12 18C12 18 10 15 8 12C10 9 12 6 12 6Z"
      fill="#A78BFA"
    />
  </svg>
);

/* ── Vapi ── */
export const VapiIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="10" fill="#6366F1" />
    <path
      d="M9 8v8l7-4-7-4z"
      fill="#ffffff"
    />
  </svg>
);

/* ── n8n ── */
export const N8nIcon: React.FC<{ size?: number }> = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#EA4B71" />
    <circle cx="8" cy="12" r="2.5" fill="#ffffff" />
    <circle cx="16" cy="12" r="2.5" fill="#ffffff" />
    <line x1="10.5" y1="12" x2="13.5" y2="12" stroke="#ffffff" strokeWidth="1.5" />
  </svg>
);

/* ── ElevenLabs ── */
export const ElevenLabsIcon: React.FC<{ size?: number }> = ({
  size = 24,
}) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <rect x="2" y="2" width="20" height="20" rx="4" fill="#1a1a2e" />
    <rect x="9" y="6" width="2.5" height="12" rx="1" fill="#ffffff" />
    <rect x="13" y="6" width="2.5" height="12" rx="1" fill="#ffffff" />
  </svg>
);
