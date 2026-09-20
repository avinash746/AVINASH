import Link from "next/link";
import Icon from "./Icon";
import { profile } from "@/lib/data";

// Pulls the file ID out of a normal Google Drive "share" link
// (https://drive.google.com/file/d/FILE_ID/view?usp=sharing) so we can
// build a direct-preview and a direct-download URL from it.
function extractDriveId(url) {
  const match = url?.match(/\/d\/([a-zA-Z0-9_-]+)/);
  return match ? match[1] : null;
}

export default function DocumentPage({ title, description, driveUrl }) {
  const fileId = extractDriveId(driveUrl);
  const previewUrl = fileId ? `https://drive.google.com/file/d/${fileId}/preview` : null;
  const downloadUrl = fileId ? `https://drive.google.com/uc?export=download&id=${fileId}` : driveUrl;

  return (
    <main className="relative min-h-screen">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-grid-fade" />

      <div className="mx-auto max-w-4xl px-4 py-14 sm:py-20">
        <div className="flex items-center justify-between">
          <Link
            href="/"
            className="flex items-center gap-1.5 text-sm font-semibold text-base-muted transition hover:text-white"
          >
            <Icon name="chevronLeft" size={16} /> Back to Portfolio
          </Link>
          <span className="font-display text-lg font-black text-gradient">{profile.initials}</span>
        </div>

        <div className="mt-10 text-center">
          <span className="section-eyebrow">
            <Icon name="award" size={13} /> {title.toUpperCase()}
          </span>
          <h1 className="mt-5 font-display text-3xl font-black sm:text-4xl">
            {profile.name}&apos;s <span className="text-gradient">{title}</span>
          </h1>
          {description && <p className="mx-auto mt-3 max-w-lg text-sm text-base-muted">{description}</p>}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {downloadUrl && (
            <a
              href={downloadUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold text-white shadow-glow transition hover:brightness-110"
              style={{ background: "linear-gradient(90deg, var(--accent), var(--accent2))" }}
            >
              <Icon name="download" size={16} /> Download {title}
            </a>
          )}
          {driveUrl && (
            <a
              href={driveUrl}
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2 rounded-xl border px-6 py-3.5 text-sm font-bold transition hover:bg-white/5"
              style={{ borderColor: "var(--accent)", color: "var(--accent)" }}
            >
              <Icon name="externalLink" size={16} /> Open in Google Drive
            </a>
          )}
        </div>

        <div className="glass-card mt-10 overflow-hidden rounded-3xl p-2">
          {previewUrl ? (
            <iframe
              src={previewUrl}
              title={`${profile.name} — ${title}`}
              className="h-[75vh] w-full rounded-2xl bg-white/5"
              allow="autoplay"
            />
          ) : (
            <p className="p-10 text-center text-sm text-base-muted">
              Preview isn&apos;t available right now — use the buttons above to view or download it.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
