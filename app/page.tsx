"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SwarmCursor from "./SwarmCursor";

const siteBasePath =
  typeof window !== "undefined" && window.location.pathname.startsWith("/YILEI")
    ? "/YILEI"
    : "";

function siteAssetPath(path: string) {
  return `${siteBasePath}${path}`;
}

type ProjectWork = {
  number: string;
  title: string;
  subtitle?: string;
  text: string;
  image?: string;
};

type ProjectCategory = {
  number: string;
  title: string;
  works: ProjectWork[];
};

const projectCategories: ProjectCategory[] = [
  {
    number: "01",
    title: "海外 AI 真人短剧",
    works: [
      {
        number: "01",
        title: "Who Is This Tramp With a Trillion-Dollar Empire?",
        subtitle: "租个女婿是神豪",
        text: "海外消耗：300W+ 美金",
        image: "/optimized/projects/trillion-dollar-empire.webp",
      },
        {
          number: "02",
          title: "I Forgot the Siren—He Never Forgot Me",
          subtitle: "溺于此海，此生不复",
          text: "海外消耗：230W+ 美金",
          image: "/optimized/projects/siren-he-never-forgot-me.webp",
        },
        {
          number: "03",
          title: "Dumped My Ex, Married the Mafia Don",
          subtitle: "踹掉前夫后，我嫁了黑手党教父",
          text: "海外消耗：200W+ 美金",
          image: "/optimized/projects/dumped-my-ex-married-the-mafia-don.webp",
        },
        {
          number: "04",
          title: "He Has Other Women, But Only Sleeps With Me",
          subtitle: "契约枕中人",
          text: "海外消耗：200W+ 美金",
          image: "/optimized/projects/he-has-other-women-only-sleeps-with-me.webp",
        },
        {
          number: "05",
          title: "One Watch, One Promise",
          subtitle: "今朝归来谢君恩",
          text: "海外消耗：120W+ 美金",
          image: "/optimized/projects/one-watch-one-promise.webp",
        },
        {
          number: "06",
          title: "One Bouquet, One Marriage",
          subtitle: "一束花，一场婚姻",
          text: "海外消耗：100W+ 美金",
          image: "/optimized/projects/one-bouquet-one-marriage.webp",
        },
    ],
  },
  {
      number: "02",
      title: "国内 AI 真人短剧",
      works: [
        {
          number: "01",
          title: "许你长愿，微言如光",
          text: "抖音 1.7 亿+｜快手 7500W+",
          image: "/optimized/projects/xu-ni-chang-yuan-wei-yan-ru-guang.webp",
        },
        {
          number: "02",
          title: "烬上婚书",
          text: "抖音 6.1 亿+｜红果 4753W+",
          image: "/optimized/projects/jin-shang-hun-shu.webp",
        },
        {
          number: "03",
          title: "旧约不负东风",
          text: "抖音 3.7 亿+｜红果 5034W+",
          image: "/optimized/projects/jiu-yue-bu-fu-dong-feng.webp",
        },
        {
          number: "04",
          title: "清风不负慕雪",
          text: "抖音 5586W+｜红果 1 亿+",
          image: "/optimized/projects/qing-feng-bu-fu-mu-xue.webp",
        },
    ],
  },
  {
      number: "03",
      title: "真人短剧",
      works: [
        {
          number: "01",
          title: "千金归来，我成了管家女儿",
          text: "抖音 2.3 亿+｜红果 4549W+",
          image: "/optimized/projects/qing-feng-bu-fu-mu-xue-real.webp",
        },
        {
          number: "02",
          title: "举报我阳台违建，我反手断全楼水电",
          text: "抖音 4.3 亿+｜快手 1.2 亿+",
          image: "/optimized/projects/jubao-yangtai-weijian-duan-shui-dian.webp",
        },
        {
          number: "03",
          title: "陆先生，余生不再见",
          text: "抖音 4.6 亿+｜快手 1.2 亿+",
          image: "/optimized/projects/lu-xian-sheng-yu-sheng-bu-zai-jian.webp",
        },
    ],
  },
];

const strengths = [
  {
    index: "能力 / 01",
    title: "短剧全流程",
    text: "拥有短剧全流程经验，负责从前期理解、素材整理、卡前剪辑到成片交付的完整链路。",
    mark: "↗",
  },
  {
    index: "能力 / 02",
    title: "项目对接与质控",
    text: "负责项目全流程对接，统筹字幕、配音、特效等环节，持续把控短剧整体质量与交付标准。",
    mark: "◌",
  },
  {
    index: "能力 / 03",
    title: "团队规范与提升",
    text: "负责组内成员规范制定、流程协作与专业能力提升，推动团队在统一标准下稳定产出。",
    mark: "＋",
  },
  {
    index: "能力 / 04",
    title: "海外爆款项目",
    text: "拥有海外短剧爆款项目经验，多部单剧消耗超过 200 万美金，部门月均消耗超过 600 万美金。",
    mark: "✳",
  },
];

const experience = [
  {
    date: "2026 — 至今",
    company: "嘉兴九州文化传媒有限公司",
    role: "后期组长",
    content: [
      "负责项目全流程的对接",
      "负责海外 AI 真人剧整体质量的把控",
      "负责组内成员的规范制定以及专业水平的提升",
      "国内 AI 真人剧多部播放破亿，单部剧纯收益 100W+ 以上",
      "海外 AI 真人剧多部单剧消耗两百万美金以上，部门月消耗六百万美金以上",
    ],
  },
  {
    date: "2025 — 2026",
    company: "重庆四月文化传媒有限公司",
    role: "后期组长",
    content: [
      "负责国内真人短剧项目全流程的对接",
      "负责短剧整体质量的把控",
      "负责组内成员的规范制定以及专业水平的提升",
      "负责卡前剪辑",
      "负责短剧字幕、配音、特效等沟通对接",
    ],
  },
  {
    date: "2023 — 2025",
    company: "湖南秦九网络科技有限公司",
    role: "剪辑师",
    content: ["负责国内真人短剧全流程剪辑出片，包括粗剪、精剪、调色等，对全流程经验丰富"],
  },
  {
    date: "2023",
    company: "长沙加加食品销售有限公司",
    role: "拍摄剪辑师",
    content: [
      "负责公司产品视频投放的拍摄剪辑，包括千川、视频号、直播、品宣等内容",
      "业绩：千川、视频号等视频数据单条破百万，千川消耗破百万",
    ],
  },
  {
    date: "2021 — 2023",
    company: "上海微盟企业发展有限公司",
    role: "剪辑组长",
    content: [
      "负责公司信息流项目，类型包括 APP、教育、短剧小说、金融、电商、网服、医美等项目（涵盖抖音、美团、拍拍贷、百度、搜狐、爱奇艺、瓜子二手车等众多公司项目）",
    ],
  },
  { date: "2020 — 2021", company: "湖南宠它互动传媒有限公司", role: "拍摄剪辑师", content: [] },
];

function Arrow() {
  return <span className="arrow" aria-hidden="true">↗</span>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [videoEnabled, setVideoEnabled] = useState(false);
  const [activeCategoryNumber, setActiveCategoryNumber] = useState(projectCategories[0].number);
  const [activeWorks, setActiveWorks] = useState<Record<string, number>>({});
  const rootRef = useRef<HTMLElement>(null);

  const closeMenu = () => setMenuOpen(false);

  const changeProjectWork = (categoryNumber: string, direction: number, total: number) => {
    setActiveWorks((current) => {
      const currentIndex = current[categoryNumber] ?? 0;
      return {
        ...current,
        [categoryNumber]: (currentIndex + direction + total) % total,
      };
    });
  };

  const activeCategory = projectCategories.find((category) => category.number === activeCategoryNumber) ?? projectCategories[0];
  const activeWorkIndex = activeWorks[activeCategory.number] ?? 0;
  const activeWork = activeCategory.works[activeWorkIndex];

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    if (window.matchMedia("(max-width: 900px)").matches) return;

    const connection = (navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    }).connection;
    if (connection?.saveData || /(^|-)2g/.test(connection?.effectiveType ?? "")) return;

    let idleId: number | undefined;
    let timeoutId: number | undefined;
    const enableVideo = () => setVideoEnabled(true);

    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(enableVideo, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(enableVideo, 1200);
    }

    return () => {
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    gsap.registerPlugin(ScrollTrigger);
    ScrollTrigger.config({ ignoreMobileResize: true });

    const context = gsap.context(() => {
      gsap.to(".hero-video", {
        yPercent: 8,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: 1.6,
        },
      });

      gsap.utils.toArray<HTMLElement>(".section-heading, .section-topline").forEach((section) => {
        const title = section.querySelector("h2");
        const index = section.querySelector(".section-index");
        const note = section.querySelector(".section-note");
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            once: true,
          },
        });

        if (index) timeline.from(index, { autoAlpha: 0, y: 18, duration: 0.65, ease: "power3.out" });
        if (title) {
          timeline.from(
            title,
            {
              autoAlpha: 0,
              yPercent: 30,
              scaleX: 0.82,
              clipPath: "inset(0 0 100% 0)",
              duration: 1.15,
              ease: "expo.out",
            },
            "-=.4",
          );
        }
        if (note) timeline.from(note, { autoAlpha: 0, y: 24, duration: 0.8, ease: "power3.out" }, "-=.7");
      });

      [
        [".about-copy", ".about-copy"],
        [".data-row", ".data-row > div"],
        [".experience-list", ".experience-item, .education-line"],
        [".project-category-list", ".project-category"],
        [".strength-grid", ".strength-card"],
      ].forEach(([trigger, items]) => {
        gsap.from(items, {
          autoAlpha: 0,
          y: 58,
          clipPath: "inset(0 0 100% 0)",
          duration: 1.05,
          stagger: 0.14,
          ease: "expo.out",
          scrollTrigger: {
            trigger,
            start: "top 84%",
            once: true,
            fastScrollEnd: true,
          },
        });
      });

      gsap.from(".contact-main", {
        autoAlpha: 0,
        y: 90,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: ".contact-main",
          start: "top 82%",
          once: true,
        },
      });
    }, root);

    return () => context.revert();
  }, []);

  return (
    <main className="site-shell" ref={rootRef}>
      <section className="hero" id="top">
        <div className="hero-ambient-motion" aria-hidden="true" />
        <video
          className="hero-video"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        >
            {videoEnabled && (
              <source
                src="https://videos.pexels.com/video-files/3130284/3130284-hd_1920_1080_25fps.mp4"
                type="video/mp4"
              />
            )}
        </video>
        <div className="hero-shade" />
        <div className="hero-grid" />
        <SwarmCursor
          className="site-swarm-cursor"
          count={520}
          size={2.2}
          spread={84}
          speed={0.9}
          swirl={0.55}
          tail={0.42}
          trail={0.5}
          wander={0.45}
          depth={0.62}
          targets=""
          color="#b8efff"
          accentColor="#63dfff"
          clickEffect="burst"
          idle="roam"
          aria-hidden="true"
        />

        <header className="site-nav shell-width">
          <a href="#top" className="wordmark" aria-label="易磊主页">
            <span className="wordmark-symbol">易/</span>
            <span>
              易磊
              <small>短剧后期 / 视频剪辑师</small>
            </span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
            <span />
            <b>菜单</b>
          </button>

          <nav
            id="primary-navigation"
            className={`primary-nav ${menuOpen ? "is-open" : ""}`}
            aria-label="主导航"
          >
            <a href="#work" onClick={closeMenu}>项目 <span>01</span></a>
            <a href="#about" onClick={closeMenu}>关于 <span>02</span></a>
            <a href="#approach" onClick={closeMenu}>方法 <span>03</span></a>
            <a href="#contact" onClick={closeMenu}>联系 <span>04</span></a>
          </nav>

          <a className="nav-cta" href="#contact">开始合作 <Arrow /></a>
        </header>

        <div className="hero-inner shell-width">
          <div className="hero-kicker">
            <span className="status-dot" />
            <span>长沙 · 接受项目邀约</span>
            <span className="hero-year">© 2026</span>
          </div>

          <div className="hero-heading-wrap">
            <h1 className="hero-title">
              <span>让每一帧</span>
              <span className="hero-title-outline">都有节奏</span>
              <span>也有情绪<span className="hero-dot">.</span></span>
            </h1>
          </div>

          <div className="hero-bottom">
            <p className="hero-intro">
              我是易磊。6 年视频剪辑制作经验，<br />
              专注用镜头、节奏和叙事，把每一段内容剪得更有吸引力、更有记忆点。
            </p>
            <a className="scroll-cue" href="#about">
              <span className="scroll-line" />
              向下探索
            </a>
          </div>
        </div>
      </section>

      <section className="about-section section-light" id="about">
        <div className="shell-width about-grid">
          <div className="section-heading dark-heading">
            <span className="section-index">01 / 关于</span>
            <h2>从后期的<br /><em>精度</em>出发。</h2>
          </div>

          <div className="about-copy">
            <p className="lead-copy">
              我从剪辑出发，把素材剪成有节奏、有情绪、能被记住的内容。
            </p>
            <p>
              6 年视频剪辑与内容制作经验，覆盖短剧、信息流、产品视频与品牌传播。熟悉从脚本理解、素材整理、卡点剪辑，到字幕、配音、包装与成片交付的完整流程，让每个镜头都服务于内容表达。
            </p>
          </div>

          <div className="data-row">
            <div><strong>6</strong><span>年剪辑经验</span></div>
            <div className="team-experience-stat">
              <strong>全流程经验</strong>
              <span>快速搭建团队框架</span>
            </div>
            <div><strong>600<span className="small-unit">W+</span></strong><span>美金海外 AI 短剧月均消耗</span></div>
          </div>
        </div>
      </section>

      <section className="experience-section section-light">
        <div className="shell-width experience-layout">
          <div className="section-heading dark-heading compact-heading">
            <span className="section-index">02 / 经历</span>
            <h2>一路把<br />事情做成。</h2>
            <p className="experience-overview">
              从海外 AI 真人短剧、国内真人短剧，到信息流与产品视频投放，覆盖项目对接、剪辑制作与后期质量把控。
            </p>
          </div>
          <div className="experience-list">
            {experience.map(({ date, company, role, content }) => (
              <details className="experience-entry" key={company}>
                <summary className="experience-item">
                  <span className="experience-date">{date}</span>
                  <strong>{company}</strong>
                  <span className="experience-role">{role}</span>
                  <span className="experience-browse">
                    <span className="experience-hint-dot" aria-hidden="true" />
                    <span>点击浏览内容</span>
                  </span>
                </summary>
                <div className="experience-details">
                  <ul className="experience-details-list">
                    {content.length > 0 ? (
                      content.map((item) => <li key={item}>{item}</li>)
                    ) : (
                      <li>简历未展开该段经历的具体项目内容。</li>
                    )}
                  </ul>
                </div>
              </details>
            ))}
            <div className="education-line">
              <span>2012 — 2015</span>
              <strong>湖南科技职业学院</strong>
              <span>电子商务 / 大专</span>
            </div>
          </div>
        </div>
      </section>

      <section className="work-section section-dark" id="work">
        <div className="shell-width">
          <div className="section-topline light-heading">
            <div>
              <span className="section-index">03 / 精选项目</span>
              <h2>把复杂的内容<br /><em>变成直觉。</em></h2>
            </div>
            <p className="section-note">三大项目分类<br />作品内容持续补充 / 2026</p>
          </div>

          <div className="project-category-list">
            {projectCategories.map((category) => (
              <button
                className={`project-category${activeCategory.number === category.number ? " is-active" : ""}`}
                key={category.number}
                type="button"
                aria-pressed={activeCategory.number === category.number}
                onClick={() => setActiveCategoryNumber(category.number)}
              >
                <span className="project-category-number">{category.number}</span>
                <h3>{category.title}</h3>
              </button>
            ))}
          </div>

          <div className="project-category-showcase">
            <div className="project-showcase-label">
              <span>滑动浏览作品</span>
            </div>
            <div className="project-work-slider" aria-live="polite">
              <button
                className="project-slide-button"
                type="button"
                aria-label={`查看${activeCategory.title}上一个作品`}
                onClick={() => changeProjectWork(activeCategory.number, -1, activeCategory.works.length)}
              >
                上一个
              </button>
              <article className="project-work-card" key={`${activeCategory.number}-${activeWork.number}`}>
                <div className={`project-work-media${activeWork.image ? " has-image" : ""}`}>
                  {activeWork.image ? (
                    <img
                      src={siteAssetPath(activeWork.image)}
                      alt={`${activeWork.subtitle ?? activeWork.title} 项目海报`}
                      width={1100}
                      height={1512}
                      sizes="(max-width: 900px) calc(100vw - 64px), 52vw"
                      loading="lazy"
                      decoding="async"
                      fetchPriority="low"
                    />
                  ) : (
                    <span>作品图待补充</span>
                  )}
                </div>
                <div className="project-work-copy">
                  <span>{activeCategory.number} / {activeWork.number}</span>
                  <h4>{activeWork.title}</h4>
                  {activeWork.subtitle && <strong>{activeWork.subtitle}</strong>}
                  <p>{activeWork.text}</p>
                </div>
              </article>
              <button
                className="project-slide-button"
                type="button"
                aria-label={`查看${activeCategory.title}下一个作品`}
                onClick={() => changeProjectWork(activeCategory.number, 1, activeCategory.works.length)}
              >
                下一个
              </button>
            </div>
            <div className="project-slider-progress">
              <span>{String(activeWorkIndex + 1).padStart(2, "0")} / {String(activeCategory.works.length).padStart(2, "0")}</span>
              <span>{activeCategory.title}作品</span>
            </div>
          </div>
        </div>
      </section>

      <section className="approach-section section-light" id="approach">
        <div className="shell-width">
          <div className="section-topline dark-heading">
            <div>
              <span className="section-index">04 / 方法</span>
              <h2>我能带来的<br /><em>不止画面。</em></h2>
            </div>
            <p className="section-note dark-note">视觉判断 × 内容经验<br />把每一次表达做得更准确</p>
          </div>

          <div className="strength-grid">
            {strengths.map((strength) => (
              <article className="strength-card" key={strength.index}>
                <div className="strength-topline">
                  <span>{strength.index}</span>
                  <span className="strength-mark">{strength.mark}</span>
                </div>
                <h3>{strength.title}</h3>
                <p>{strength.text}</p>
                <span className="strength-line" />
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-grid" />
        <div className="shell-width contact-inner">
          <div className="contact-topline">
            <span className="section-index">05 / 联系</span>
            <span>让每一次表达都更清晰。</span>
          </div>
          <div className="contact-main">
            <p className="eyebrow">有一个项目正在发生？</p>
            <h2>让我们把<br /><span>它做得更有感觉。</span></h2>
            <a className="contact-button" href="#top">发起一次沟通 <Arrow /></a>
          </div>
          <div className="contact-footer">
            <div className="contact-city">
              <span className="footer-label">所在城市</span>
              <strong>长沙 / 中国</strong>
            </div>
            <div className="contact-details">
              <span className="footer-label">联系方式</span>
              <a href="tel:18569469597">18569469597</a>
              <span>微信：a949647115a</span>
            </div>
            <div className="contact-qr-card">
              <div className="contact-qr-frame">
                <img
                  src={siteAssetPath("/optimized/contact-wechat-qr.webp")}
                  alt="微信二维码"
                  width={128}
                  height={128}
                  sizes="128px"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <span>扫码添加微信</span>
            </div>
            <a className="back-top" href="#top">返回顶部 <Arrow /></a>
          </div>
        </div>
      </section>
    </main>
  );
}

