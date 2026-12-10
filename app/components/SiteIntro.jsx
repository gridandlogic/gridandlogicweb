export function SiteIntro() {
  const words = ["Grid", "&", "Logic"];
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="site-intro__inner">
        <span className="site-intro__eyebrow">Independent digital studio</span>
        <span className="site-intro__wordmark">
          {words.map((word, wordIndex) => (
            <span className="site-intro__word" key={word}>
              {Array.from(word).map((letter, letterIndex) => (
                <span
                  className={letterIndex === 0 && word !== "&" ? "site-intro__initial" : undefined}
                  key={`${word}-${letterIndex}`}
                  style={{ "--letter-index": wordIndex * 5 + letterIndex }}
                >
                  {letter}
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className="site-intro__line"><span /></span>
        <span className="site-intro__foot">Design meets possibility.</span>
      </div>
    </div>
  );
}
