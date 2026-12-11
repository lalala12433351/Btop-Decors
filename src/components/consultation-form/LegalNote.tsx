import Link from "next/link";

export default function LegalNote() {
  return (
    <p className="text-center text-[15px] leading-relaxed text-muted">
      By submitting this form, you agree to the{" "}
      <Link href="/privacy-policy" className="font-medium text-primary-deep underline decoration-primary underline-offset-2 hover:decoration-primary-deep">
        privacy policy
      </Link>{" "}
      &amp;{" "}
      <Link href="/terms" className="font-medium text-primary-deep underline decoration-primary underline-offset-2 hover:decoration-primary-deep">
        terms and conditions
      </Link>
    </p>
  );
}
