import { useEffect, useState } from "react";
import type { BusinessCardData } from "./types/business-card";
import "./App.css";
import SocialIcon from "./components/SocialIcons";
import ProfileSection from "./components/ProfileSection";
import ContactActions from "./components/ContactActions";
import TopControls from "./components/TopControls";
import SocialLinksSection from "./components/SocialLinksSection";
import Footer from "./components/Footer";

function PublicCard() {
  const [data, setData] = useState<BusinessCardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [language, setLanguage] = useState<"en" | "ar">("en");
  const [darkMode, setDarkMode] = useState(false);
  const [cardTheme, setCardTheme] = useState<
    "classic" | "clean" | "dark" | "colorful" | "elegant"
  >("classic");
  const [iconSm, iconLg] = [20, 25];

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}data.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load business card data");
        }

        return response.json();
      })
      .then((result: BusinessCardData) => {
        setData(result);
        setLanguage(result.settings.defaultLanguage);
        setDarkMode(result.settings.theme === "dark");
        setCardTheme(result.settings.cardTheme || "classic");
      })
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(() => {
    if (!data) return;

    const isArabic = language === "ar";
    const profile = data.profile;

    const name = isArabic ? profile.nameAr || profile.name : profile.name;

    const title = isArabic ? profile.titleAr || profile.title : profile.title;

    const bio = isArabic ? profile.bioAr || profile.bio : profile.bio;

    document.title = title ? `${name} | ${title}` : name;

    document.documentElement.lang = language;
    document.documentElement.dir = isArabic ? "rtl" : "ltr";

    const description = document.querySelector<HTMLMetaElement>(
      'meta[name="description"]',
    );

    if (description) {
      description.content = bio || document.title;
    }
  }, [data, language]);
  useEffect(() => {
    if (!data || loading || error) return;

    const page = document.querySelector<HTMLElement>(".page");

    const themeColor = document.querySelector<HTMLMetaElement>(
      'meta[name="theme-color"]',
    );

    if (!page || !themeColor) return;

    const accent = getComputedStyle(page).getPropertyValue("--accent").trim();

    if (accent) {
      themeColor.content = accent;
    }
  }, [data, loading, error, cardTheme, darkMode]);
  if (loading) return <div className="status">Loading...</div>;

  if (error) return <div className="status">{error}</div>;
  if (!data) return null;

  const isArabic = language === "ar";
  const profile = data.profile;

  const name = isArabic ? profile.nameAr || profile.name : profile.name;
  const title = isArabic ? profile.titleAr || profile.title : profile.title;
  const bio = isArabic ? profile.bioAr || profile.bio : profile.bio;
  const address = isArabic
    ? profile.addressAr || profile.address
    : profile.address;

  const links = [...data.links]
    .filter((link) => link.enabled && link.url)
    .sort((a, b) => a.order - b.order);

  return (
    <main
      className={`page theme-${cardTheme} ${darkMode ? "dark" : ""}`}
      dir={isArabic ? "rtl" : "ltr"}>
      <TopControls
        isArabic={isArabic}
        setLanguage={setLanguage}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      <section className="business-card">
        <div className="card-decoration" />

        <ProfileSection
          name={name}
          title={title}
          bio={bio}
          photo={profile.photo}
          isArabic={isArabic}
        />

        <div className="card-divider" />
        <ContactActions
          profile={profile}
          isArabic={isArabic}
          iconSize={iconSm}
        />

        <SocialLinksSection links={links} isArabic={isArabic} iconLg={iconLg} />

        {(address || profile.email) && (
          <div className="business-details">
            {address && <p>⌖ {address}</p>}
            {profile.email && (
              <p>
                <SocialIcon platform="emailopen" size={15} /> {profile.email}
              </p>
            )}
          </div>
        )}

        <Footer isArabic={isArabic} />
      </section>
    </main>
  );
}

function App() {
  return <PublicCard />;
}

export default App;
