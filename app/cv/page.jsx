import DocumentPage from "@/components/DocumentPage";
import { profile } from "@/lib/data";

export const metadata = {
  title: "CV | Avinash Kumar",
  description: "View or download Avinash Kumar's full CV.",
};

export default function CvPage() {
  return (
    <DocumentPage
      title="CV"
      description="The detailed version, with a photo — a full walkthrough of my education, experience, and projects."
      driveUrl={profile.cvUrl}
    />
  );
}
