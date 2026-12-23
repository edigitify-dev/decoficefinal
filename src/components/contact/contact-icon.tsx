type ContactIconName = "mail" | "phone" | "whatsapp" | "clock" | "globe" | "previous" | "next";

export function ContactIcon({ name }: { name: ContactIconName }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {name === "mail" && (
        <>
          <rect x="3" y="5" width="18" height="14" rx="1.5" />
          <path d="m4 6 8 6 8-6" />
        </>
      )}
      {name === "phone" && (
        <path d="M21 16.5v3a1.5 1.5 0 0 1-1.6 1.5A17.5 17.5 0 0 1 3 4.6 1.5 1.5 0 0 1 4.5 3h3a1.5 1.5 0 0 1 1.5 1.3l.5 3a1.5 1.5 0 0 1-.5 1.4l-1.7 1.4a14 14 0 0 0 6.6 6.6l1.4-1.7a1.5 1.5 0 0 1 1.4-.5l3 .5a1.5 1.5 0 0 1 1.3 1.5Z" />
      )}
      {name === "whatsapp" && (
        <>
          <path d="M20.5 11.7a8.5 8.5 0 0 1-12.7 7.4L3 20.5l1.4-4.7a8.5 8.5 0 1 1 16.1-4.1Z" />
          <path d="m8 7.5 1.5 2-1 1.2a9 9 0 0 0 4.8 4.8l1.2-1 2 1.5c-.6 2-2.3 2-4 1a13 13 0 0 1-5.5-5.5c-1-1.7-1-3.4 1-4Z" />
        </>
      )}
      {name === "clock" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </>
      )}
      {name === "globe" && (
        <>
          <circle cx="12" cy="12" r="9" />
          <ellipse cx="12" cy="12" rx="4" ry="9" />
          <path d="M3 12h18" />
        </>
      )}
      {name === "previous" && <path d="m14 7-5 5 5 5" />}
      {name === "next" && <path d="m10 7 5 5-5 5" />}
    </svg>
  );
}
