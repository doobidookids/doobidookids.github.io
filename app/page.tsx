"use client";

import { useEffect, useState } from "react";

const brandConfig = {
  brandName: "DOOBIDOO",
  channelName: "DOOBIDOO Kids",
  youtubeHandle: "@doobidooKids",
  youtubeUrl: "https://www.youtube.com/@doobidooKids",
  tagline: "Big Adventures. Funny Battles. Endless Imagination.",
  contactEmail: "",
};

const assetPath = (file: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/${file}`;

const worlds = [
  { name: "DINOSAURS", copy: "Roar into prehistoric adventures.", icon: "🦖", color: "green" },
  { name: "ANIMALS", copy: "Wild friends. Big personalities.", icon: "🦁", color: "yellow" },
  { name: "MACHINES", copy: "Big wheels. Bigger adventures.", icon: "🚙", color: "orange" },
  { name: "ROBOTS", copy: "Beep. Boom. Let’s go!", icon: "🤖", color: "purple" },
  { name: "OCEAN", copy: "Dive into underwater adventures.", icon: "🐳", color: "blue" },
  { name: "SPACE", copy: "Adventure beyond the stars.", icon: "🚀", color: "navy" },
];

const episodes = [
  {
    id: "GhUrCUbpwzo",
    titleEn: "Poot! Fly, Little Dinosaur 🦖💨",
    titleKo: "뿡! 날아라 도마뱀 🦖💨",
    matchupEn: "T-REX FART ROCKET · DINOSAUR SONG",
    matchupKo: "티라노사우루스 방귀 로켓 · 신나는 공룡 동요",
    duration: "0:58",
    thumbnail: "episodes/dinosaur-fart-rocket.jpg",
    videoUrl: "https://www.youtube.com/watch?v=GhUrCUbpwzo",
  },
  {
    id: "xkmg1qNNFQ4",
    titleEn: "Lion vs. Excavator 🦁💥🚜 — Who Will Win?",
    titleKo: "사자 VS 굴착기 🦁💥🚜 과연 누가 이길까?",
    matchupEn: "ANIMALS · MACHINES · FUN BATTLE",
    matchupKo: "동물 · 탈것 · 신나는 대결",
    duration: "2:15",
    thumbnail: "episodes/lion-vs-excavator.jpg",
    videoUrl: "https://www.youtube.com/watch?v=xkmg1qNNFQ4",
  },
];

function Logo() {
  return (
    <a className="logo" href="#home" aria-label="DOOBIDOO home">
      {"DOOBIDOO".split("").map((letter, index) => <span key={index}>{letter}</span>)}
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [locale, setLocale] = useState<"ko" | "en">("ko");
  const closeMenu = () => setMenuOpen(false);
  const L = (en: string, ko: string) => locale === "ko" ? ko : en;

  useEffect(() => {
    const saved = window.localStorage.getItem("doobidoo-locale");
    if (saved === "ko" || saved === "en") { setLocale(saved); document.documentElement.lang = saved; return; }
    const applyDetected = (country?: string) => {
      const isKorea = country === "KR" || (!country && (Intl.DateTimeFormat().resolvedOptions().timeZone === "Asia/Seoul" || navigator.language.toLowerCase().startsWith("ko")));
      const detected = isKorea ? "ko" : "en";
      setLocale(detected); document.documentElement.lang = detected;
    };
    applyDetected();
  }, []);

  const changeLocale = (next: "ko" | "en") => {
    setLocale(next);
    window.localStorage.setItem("doobidoo-locale", next);
    document.documentElement.lang = next;
  };

  return (
    <main>
      <header className="site-header">
        <div className="header-inner">
          <Logo />
          <button className="menu-button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
          <nav className={menuOpen ? "nav open" : "nav"} aria-label="Main navigation">
            <a href="#home" onClick={closeMenu}>{L("Home","홈")}</a>
            <a href="#about" onClick={closeMenu}>{L("About","두비두 소개")}</a>
            <a href="#worlds" onClick={closeMenu}>{L("Worlds","월드")}</a>
            <a href="#episodes" onClick={closeMenu}>{L("Episodes","에피소드")}</a>
            <a href="#parents" onClick={closeMenu}>{L("For Parents","부모님께")}</a>
            <div className="language-switch" aria-label="Language selector"><button className={locale === "ko" ? "active" : ""} onClick={() => changeLocale("ko")} aria-pressed={locale === "ko"}>KO</button><button className={locale === "en" ? "active" : ""} onClick={() => changeLocale("en")} aria-pressed={locale === "en"}>EN</button></div>
            <a className="button button-small" href={brandConfig.youtubeUrl} target="_blank" rel="noreferrer">{L("Watch on YouTube","유튜브에서 보기")} <span>↗</span></a>
          </nav>
        </div>
      </header>

      <section className="hero" id="home">
        <div className="hero-orb orb-one" /><div className="hero-orb orb-two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span>★</span> {L("WELCOME TO DOOBIDOO","두비두에 온 걸 환영해요")}</div>
            <h1>{L("Big Adventures.","커다란 모험.")}<br /><em>{L("Funny Battles.","재미있는 대결.")}</em><br />{L("Endless Imagination.","끝없는 상상.")}</h1>
            <p>{L("Meet dinosaurs, animals, machines and more in a world where every adventure brings a new surprise.","공룡, 동물, 탈것, 로봇이 함께하는 세상. 모험을 떠날 때마다 새로운 놀라움이 기다려요.")}</p>
            <div className="hero-actions">
              <a className="button button-primary" href={brandConfig.youtubeUrl} target="_blank" rel="noreferrer"><span className="play">▶</span> {L("Watch on YouTube","유튜브에서 보기")}</a>
              <a className="button button-secondary" href="#worlds">{L("Explore Our Worlds","두비두 월드 탐험하기")} <span>↓</span></a>
            </div>
            <div className="mini-trust"><span className="avatars">🦖 🦁 🤖</span><span>{L("One big world.","하나의 커다란 세상.")}<br /><b>{L("Endless new friends.","끝없이 만나는 새 친구들.")}</b></span></div>
          </div>
          <div className="hero-visual" aria-label="DOOBIDOO green dinosaur mascot and colorful brand logo">
            <div className="spark s1">✦</div><div className="spark s2">★</div><div className="spark s3">●</div>
            <img className="channel-banner" src={assetPath("channel-banner.jpg")} alt="DOOBIDOO colorful official channel banner with green dinosaur mascot" />
            <img className="mascot-badge" src={assetPath("channel-profile.jpg")} alt="DOOBIDOO official green dinosaur mascot" />
            <div className="world-pill pill-lion">🦁 <span>ANIMALS</span></div>
            <div className="world-pill pill-truck">🚙 <span>MACHINES</span></div>
            <div className="world-pill pill-robot">🤖 <span>ROBOTS</span></div>
          </div>
        </div>
        <a className="scroll-cue" href="#about">{L("SCROLL TO EXPLORE","아래로 탐험하기")} <span>↓</span></a>
      </section>

      <section className="about section" id="about">
        <div className="container about-grid">
          <div className="about-art">
            <div className="planet"><span className="planet-emoji">🌎</span><span className="orbit orbit-a">🦖</span><span className="orbit orbit-b">🚀</span><span className="orbit orbit-c">🐳</span></div>
          </div>
          <div className="section-copy">
            <div className="eyebrow">{L("ABOUT DOOBIDOO","두비두 이야기")}</div>
            <h2>{L("A World Made for","커다란 상상을 위한")}<br /><em>{L("Big Imaginations","신나는 세상")}</em></h2>
            <p>{L("DOOBIDOO is a playful animation world filled with dinosaurs, animals, machines, robots and unexpected adventures.","두비두는 공룡, 동물, 탈것, 로봇과 예측할 수 없는 모험이 가득한 즐거운 애니메이션 세상이에요.")}</p>
            <p>{L("Every episode brings new characters, new challenges and plenty of funny surprises.","매 에피소드마다 새로운 친구와 도전, 웃음 가득한 반전이 찾아옵니다.")}</p>
            <div className="about-tags"><span>{L("PLAYFUL","즐거움")}</span><span>{L("CURIOUS","호기심")}</span><span>{L("ADVENTUROUS","모험")}</span></div>
          </div>
        </div>
      </section>

      <section className="worlds section" id="worlds">
        <div className="container">
          <div className="section-heading centered"><div className="eyebrow">{L("SO MANY PLACES TO GO","어디로든 떠나 봐요")}</div><h2>{L("Explore Our","두비두의")} <em>{L("Worlds","다양한 월드")}</em></h2><p>{L("Every world has new friends, big challenges and surprises waiting around the corner.","모든 월드에는 새로운 친구와 커다란 도전, 깜짝 놀랄 일이 기다리고 있어요.")}</p></div>
          <div className="world-grid">
            {worlds.map((world, i) => (
              <article className={`world-card ${world.color}`} key={world.name} tabIndex={0}>
                <span className="world-number">0{i + 1}</span><div className="world-icon" aria-hidden="true">{world.icon}</div>
                <h3>{L(world.name, ["공룡","동물","탈것","로봇","바다","우주"][i])}</h3><p>{L(world.copy,["우렁찬 선사시대 모험.","개성 넘치는 야생 친구들.","커다란 바퀴, 더 큰 모험.","삐빅! 신나는 출발!","물속으로 풍덩 떠나요.","별 너머로 떠나는 모험."][i])}</p><span className="card-arrow" aria-hidden="true">↗</span>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="episodes section" id="episodes">
        <div className="container">
          <div className="split-heading"><div><div className="eyebrow">{L("FEATURED EPISODES","추천 에피소드")}</div><h2>{L("Watch the","모험을")} <em>{L("Adventure","만나 보세요")}</em></h2></div><a className="text-link" href={brandConfig.youtubeUrl} target="_blank" rel="noreferrer">{L("VISIT OUR CHANNEL","채널 방문하기")} <span>↗</span></a></div>
          <div className="episode-grid">
            {episodes.map((episode) => (
              <article className="episode-card" key={episode.id}>
                <a className="episode-thumb" href={episode.videoUrl} target="_blank" rel="noreferrer" aria-label={L(`Watch ${episode.titleEn} on YouTube`, `${episode.titleKo} 유튜브에서 보기`)}>
                  <img src={assetPath(episode.thumbnail)} alt={L(`${episode.titleEn} video thumbnail`, `${episode.titleKo} 영상 썸네일`)} />
                  <span className="episode-duration">{episode.duration}</span><span className="round-play">▶</span>
                </a>
                <div className="episode-info"><span>{L(episode.matchupEn,episode.matchupKo)}</span><h3>{L(episode.titleEn,episode.titleKo)}</h3><a href={episode.videoUrl} target="_blank" rel="noreferrer">{L("Watch on YouTube","유튜브에서 보기")} ↗</a></div>
              </article>
            ))}
          </div>
          <p className="episode-note">{L("Two DOOBIDOO adventures are now ready to watch. New episodes will be added here.","두비두의 첫 두 모험을 지금 만나 보세요. 새 영상도 이곳에 계속 추가됩니다.")}</p>
        </div>
      </section>

      <section className="why section">
        <div className="container"><div className="section-heading centered"><div className="eyebrow">{L("WHY KIDS LOVE DOOBIDOO","아이들이 두비두를 좋아하는 이유")}</div><h2>{L("More Fun in","모든 이야기에")} <em>{L("Every Story","더 큰 재미")}</em></h2></div>
          <div className="value-grid"><div><b>01</b><span>⚡</span><h3>{L("BIG ADVENTURES","커다란 모험")}</h3><p>{L("Every episode brings something new.","매 에피소드마다 새로운 일이 펼쳐져요.")}</p></div><div><b>02</b><span>☺</span><h3>{L("FUN CHARACTERS","즐거운 친구들")}</h3><p>{L("Dinosaurs, animals, machines and more.","공룡, 동물, 탈것과 더 많은 친구들.")}</p></div><div><b>03</b><span>✦</span><h3>{L("FUNNY SURPRISES","웃음 가득 반전")}</h3><p>{L("Battles don’t always end the way you expect.","대결의 끝은 언제나 예상 밖이에요.")}</p></div></div>
        </div>
      </section>

      <section className="parents section" id="parents">
        <div className="container parents-grid">
          <div className="parent-card"><img src={assetPath("channel-profile.jpg")} alt="Friendly DOOBIDOO dinosaur mascot" /><span className="care-badge">MADE<br />WITH CARE<br />♥</span></div>
          <div className="section-copy"><div className="eyebrow">{L("FOR PARENTS & GUARDIANS","부모님과 보호자께")}</div><h2>{L("Fun for Kids.","아이에게는 즐겁게.")}<br /><em>{L("Made with Care.","세심한 마음으로.")}</em></h2><p>{L("DOOBIDOO creates colorful animated adventures designed to be exciting, playful and easy to enjoy around the world.","두비두는 전 세계 아이들이 신나고 즐겁게 볼 수 있는 다채로운 애니메이션 모험을 만듭니다.")}</p><p>{L("Our action focuses on cartoon-style fun rather than realistic violence.","사실적인 폭력 대신 만화적인 재미와 유쾌한 액션에 집중합니다.")}</p>
            <ul className="check-list"><li>{L("Cartoon-style action","만화적인 액션")}</li><li>{L("No graphic violence or gore","잔혹하거나 사실적인 폭력 없음")}</li><li>{L("Friendly, playful tone","친근하고 유쾌한 분위기")}</li><li>{L("Global visual storytelling","글로벌 비주얼 스토리텔링")}</li></ul>
          </div>
        </div>
      </section>

      <section className="language section">
        <div className="container language-inner"><div className="globe-mark">🌐</div><div><div className="eyebrow light">{L("STORIES BEYOND LANGUAGE","언어를 넘어 전하는 이야기")}</div><h2>{L("Big stories don’t always","커다란 이야기에는 언제나")}<br />{L("need","많은")} <em>{L("big words.","말이 필요하진 않아요.")}</em></h2><p>{L("Expressive characters, action and visual storytelling help kids around the world enjoy every adventure.","표정 풍부한 캐릭터와 액션, 비주얼 스토리텔링으로 세계의 아이들이 함께 모험을 즐길 수 있어요.")}</p></div><div className="hello-cloud"><span>HELLO!</span><span>안녕!</span><span>¡HOLA!</span><span>OLÁ!</span><span>こんにちは!</span></div></div>
      </section>

      <section className="final-cta section">
        <div className="container cta-inner"><div className="eyebrow">{L("THE FUN IS JUST BEGINNING","재미는 이제 시작이에요")}</div><h2>{L("Ready for the Next","다음 모험을 떠날")}<br /><em>{L("Adventure?","준비됐나요?")}</em></h2><p>{L("New characters. New worlds. New surprises.","새로운 친구. 새로운 세상. 새로운 놀라움.")}</p><a className="button button-primary" href={brandConfig.youtubeUrl} target="_blank" rel="noreferrer"><span className="play">▶</span> {L("Watch DOOBIDOO on YouTube","유튜브에서 두비두 보기")}</a><div className="cta-friends" aria-hidden="true">🦖 <span>🦁</span> 🚙 <span>🤖</span></div></div>
      </section>

      <footer><div className="container footer-grid"><div><Logo /><p>{L("Big Adventures. Funny Battles.","커다란 모험. 재미있는 대결.")}<br />{L("Endless Imagination.","끝없는 상상.")}</p></div><div><b>{L("EXPLORE","둘러보기")}</b><a href="#about">{L("About","두비두 소개")}</a><a href="#worlds">{L("Our Worlds","두비두 월드")}</a><a href="#episodes">{L("Episodes","에피소드")}</a></div><div><b>{L("FOR GROWN-UPS","어른들을 위한 안내")}</b><a href="#parents">{L("For Parents","부모님께")}</a>{brandConfig.contactEmail && <a href={`mailto:${brandConfig.contactEmail}`}>{L("Business & Collaboration","비즈니스 및 협업")}</a>}</div><div><b>{L("FOLLOW THE FUN","두비두 만나기")}</b><a className="youtube-link" href={brandConfig.youtubeUrl} target="_blank" rel="noreferrer">▶ YouTube</a><span>{brandConfig.youtubeHandle}</span></div></div><div className="container footer-bottom"><span>© 2026 DOOBIDOO. {L("All rights reserved.","모든 권리 보유.")}</span><a href="#home">{L("BACK TO TOP","맨 위로")} ↑</a></div></footer>
    </main>
  );
}
