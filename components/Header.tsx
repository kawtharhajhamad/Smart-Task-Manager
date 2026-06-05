"use client";

interface Props {
  search: string;

  setSearch:
    React.Dispatch<
      React.SetStateAction<string>
    >;

  t: {
    title: string;
    search: string;
  };

  language: "ar" | "en";

  setLanguage:
    React.Dispatch<
      React.SetStateAction<"ar" | "en">
    >;
}

const Header = ({
  search,
  setSearch,
  t,
  language,
  setLanguage,
}: Props) => {

  const today = new Date().toLocaleDateString(
    language === "ar"
      ? "ar-EG"
      : "en-US",
    {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (

    <div className="header">
      <button
        onClick={() =>
          setLanguage(
            language === "ar"
              ? "en"
              : "ar"
          )
        }
      >
        {language === "ar"
          ? "English"
          : "العربية"}
      </button>

      <div>
        <h1>{t.title}</h1>

        <p className="date">
          {today}
        </p>
      </div>

      <div className="search-box">

        <input
          type="text"
          placeholder={t.search}
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />
        

      </div>

      

    </div>
  );
};

export default Header;