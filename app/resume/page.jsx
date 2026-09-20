import DocumentPage from "@/components/DocumentPage";
import { profile } from "@/lib/data";

export const metadata = {
  title: "Resume | Avinash Kumar",
  description: "View or download Avinash Kumar's resume.",
};

export default function ResumePage() {
  return (
    <DocumentPage
      title="Resume"
      description="A concise, no-photo overview of my experience, skills, and projects — ready to attach to job applications."
      driveUrl={profile.resumeUrl}
    />
  );
}
