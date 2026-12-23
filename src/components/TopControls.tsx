interface TopControlsProps {
  isArabic: boolean;
  setLanguage: (lang: "ar" | "en") => void;
  darkMode: boolean;
  setDarkMode: (mode: boolean) => void;
}

function TopControls({
  isArabic,
  setLanguage,
  darkMode,
  setDarkMode,
}: TopControlsProps) {
  return (
    <div className="top-controls">
      <button
        className="control-button"
        onClick={() => setLanguage(isArabic ? "en" : "ar")}>
        {isArabic ? "English" : "العربية"}
      </button>

      <button
        className="control-button"
        onClick={() => setDarkMode(!darkMode)}
        aria-label="Toggle color theme">
        {darkMode ? "☀" : "☾"}
      </button>
    </div>
  );
}

export default TopControls;
