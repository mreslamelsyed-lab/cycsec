export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8 prose-invert">
      <h1 className="font-display text-3xl font-bold">Privacy Policy</h1>
      <p className="mt-4 text-fg-secondary text-sm">
        CYSECX collects only the information necessary to respond to inquiries and operate the platform.
        Contact submissions are stored in Firebase Firestore. Chatbot messages are sent to the configured AI provider to
        generate a reply, and your conversation history is kept in your own browser&apos;s local storage until you clear it
        with the trash button in the chat window. Game scores are verified on the server; your personal best is kept in your browser.
        To request deletion, email {process.env.NEXT_PUBLIC_COMPANY_EMAIL || 'cysecx17@gmail.com'}.
      </p>
      <p className="mt-4 text-xs text-fg-muted">Placeholder text. Replace with a legally reviewed policy (including a retention period) before commercial launch.</p>
    </div>
  );
}