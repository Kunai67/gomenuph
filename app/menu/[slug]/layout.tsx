import { Metadata } from "next";
import { supabaseStore } from "../../lib/supabase-store";

type Props = {
  params: Promise<{ slug: string }>;
  children: React.ReactNode;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;

  try {
    const venueId = await supabaseStore.getVenueBySlug(slug);
    if (!venueId) {
      return {
        title: "Menu Not Found",
      };
    }

    // const [settings, venue] = await Promise.all([
    //   supabaseStore.getSettings(venueId),
    //   supabaseStore.getVenueById(venueId),
    // ]);

    const settings = await supabaseStore.getSettings(venueId);

    // if (!settings || !venue) {
    if (!settings) {
      return {
        title: "Menu Not Found",
      };
    }

    const title = `${settings.name} - Digital Menu`;
    const description =
      settings.tagline || `View the digital menu for ${settings.name}`;
    const url = `${process.env.NEXT_PUBLIC_SITE_URL || "https://gomenu.ph"}/menu/${slug}`;

    return {
      title,
      description,
      openGraph: {
        title,
        description,
        url,
        siteName: "GoMenu",
        type: "website",
        locale: "en_US",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
      },
      alternates: {
        canonical: url,
      },
      robots: {
        index: true,
        follow: true,
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Digital Menu",
      description: "View our digital menu",
    };
  }
}

export default function MenuLayout({ children }: Props) {
  return children;
}
