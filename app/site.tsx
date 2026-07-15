"use client";

import Link from "next/link";
import { useState } from "react";

export type PageKey = "home" | "profile" | "career" | "tactics" | "honours" | "moments" | "sources";

const nav = [
  ["profile", "档案"],
  ["career", "轨迹"],
  ["tactics", "战术"],
  ["honours", "数据"],
  ["moments", "时刻"],
] as const;

const links = {
  profile: "/profile",
  career: "/career",
  tactics: "/tactics",
  honours: "/honours",
  moments: "/moments",
  sources: "/sources",
} as const;

function Header({ active }: { active: PageKey }) {
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">16</span>
          <span>RODRI <span className="brand-sub">The architecture of control</span></span>
        </Link>
        <nav className="desktop-nav" aria-label="主导航">
          <Link className={`nav-link ${active === "home" ? "active" : ""}`} href="/">首页</Link>
          {nav.map(([key, label]) => <Link key={key} className={`nav-link ${active === key ? "active" : ""}`} href={links[key]}>{label}</Link>)}
          <Link className={`nav-link ${active === "sources" ? "active" : ""}`} href="/sources">资料库</Link>
        </nav>
        <span className="header-meta">1996— / ES</span>
        <button className="menu-button" type="button" aria-expanded={open} aria-controls="mobile-nav" aria-label={open ? "关闭菜单" : "打开菜单"} onClick={() => setOpen((value) => !value)}>{open ? "×" : "☰"}</button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav ${open ? "open" : ""}`} aria-label="移动端主导航">
        <Link className="nav-link" href="/" onClick={() => setOpen(false)}>首页</Link>
        {nav.map(([key, label]) => <Link key={key} className="nav-link" href={links[key]} onClick={() => setOpen(false)}>{label}</Link>)}
        <Link className="nav-link" href="/sources" onClick={() => setOpen(false)}>资料库</Link>
      </nav>
    </header>
  );
}

function Footer() {
  return <footer className="site-footer"><div className="container footer-inner"><span className="footer-code">RODRI / 16 / CONTROL</span><p>人物资料与战术观察专题 · 数据标注截至 2026.07</p></div></footer>;
}

function Shell({ active, children }: { active: PageKey; children: React.ReactNode }) {
  return <div className="site-shell"><a className="skip-link" href="#main-content">跳到主要内容</a><Header active={active} /><main id="main-content">{children}</main><Footer /></div>;
}

function PageHero({ eyebrow, title, children, tags = [] }: { eyebrow: string; title: string; children: React.ReactNode; tags?: string[] }) {
  return <section className="page-hero"><div className="container"><p className="eyebrow gold">{eyebrow}</p><h1 className="display">{title}</h1><p className="lede">{children}</p>{tags.length > 0 && <div className="page-kicker">{tags.map((tag) => <span className="tag gold" key={tag}>{tag}</span>)}</div>}</div></section>;
}

function Home() {
  return <>
    <section className="hero"><div className="container hero-grid"><div><p className="eyebrow gold">Rodrigo Hernández Cascante / 16</p><h1 className="display">掌控<span>比赛</span>的人</h1><p className="lede">从马德里青训到曼城与西班牙的中场核心。罗德里不只是一个 Holding Midfielder，他是比赛秩序的来源。</p><div className="hero-actions"><Link className="button button-primary" href="/career">查看职业轨迹 ↗</Link><Link className="button button-secondary" href="/tactics">进入战术实验室 ↗</Link></div></div><div className="hero-card" role="img" aria-label="罗德里16号球衣主题的深红色人物视觉"><div className="hero-card-top"><span>MCFC / ESP</span><span>BALLON D&apos;OR 2024</span></div><div className="hero-card-caption">他用站位、传球与判断力，把后腰位置变成现代足球的控制中心。</div><div className="hero-card-number">16</div></div></div></section>
    <section className="section"><div className="container"><div className="section-heading"><div><p className="eyebrow">The case for Rodri</p><h2 className="section-title">不喧哗，<br />但改变比赛。</h2></div><p className="section-copy">真正的核心不总是最靠近镜头的人。有时，他站在中卫身前，接住第一脚球，然后决定整支球队下一步往哪里走。</p></div><div className="proof-grid"><article className="proof-card"><span className="proof-year">2024</span><h3 className="proof-title">金球奖</h3><p className="proof-note">后腰位置对个人荣誉天花板的一次突破</p></article><article className="proof-card"><span className="proof-year">EURO 2024</span><h3 className="proof-title">赛事最佳球员</h3><p className="proof-note">521分钟、92.84%传球成功率</p></article><article className="proof-card"><span className="proof-year">UCL FINAL / 2023</span><h3 className="proof-title">决赛制胜球</h3><p className="proof-note">曼城首座欧冠与三冠王的关键一脚</p></article></div></div></section>
    <section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="status-card"><div><p className="eyebrow">Live status / 2026.07.15</p><h2 className="status-title">西班牙进入世界杯决赛</h2><p className="status-detail">罗德里在对法国的半决赛中打满90分钟，继续担任西班牙中场的控制轴。</p></div><div className="status-badge">Spain<br />Final<br />19 JUL</div></div></div></section>
    <section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="route-grid"><Link className="route-card" href="/profile"><p className="eyebrow">01 / Profile</p><h3>先认识这个人</h3><p>从基本资料到他的六种球员标签。</p><span className="route-arrow">↗</span></Link><Link className="route-card" href="/tactics"><p className="eyebrow">02 / Tactics</p><h3>再理解他的比赛</h3><p>站位、出球、压迫与进攻参与。</p><span className="route-arrow">↗</span></Link><Link className="route-card" href="/moments"><p className="eyebrow">03 / Moments</p><h3>最后回到那些时刻</h3><p>欧冠、欧洲杯、金球奖与世界杯。</p><span className="route-arrow">↗</span></Link></div></div></section>
  </>;
}

function Profile() {
  return <><PageHero eyebrow="01 / Player profile" title="他不是传统后腰。">罗德里同时承担防守、组织、推进和终结。他的价值，存在于球队每一次攻守转换的连接处。</PageHero><section className="section"><div className="container profile-grid"><div><p className="eyebrow">Identity card</p><div className="data-list"><div className="data-row"><span className="data-label">全名</span><span className="data-value">Rodrigo Hernández Cascante</span></div><div className="data-row"><span className="data-label">出生</span><span className="data-value">1996.06.22 / Madrid</span></div><div className="data-row"><span className="data-label">位置</span><span className="data-value">后腰 / 中场</span></div><div className="data-row"><span className="data-label">身高</span><span className="data-value">约 1.90 m</span></div><div className="data-row"><span className="data-label">号码</span><span className="data-value">16</span></div><div className="data-row"><span className="data-label">合同至</span><span className="data-value">2027.06</span></div></div></div><div><p className="eyebrow">Player language</p><div className="feature-panel"><h3>像布斯克茨一样读空间，像中卫一样保护身后，像组织者一样把球送出去。</h3><p>他的比赛不是某一个单项能力的展示，而是一整套互相支撑的系统：站位让传球更安全，传球让队友更自由，身体让球队在转换时更稳定。</p><div className="page-kicker"><span className="tag gold">Positioning</span><span className="tag gold">Press resistance</span><span className="tag gold">Tempo control</span><span className="tag gold">Big moments</span></div></div></div></div></section><section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="feature-panel" style={{ background: "var(--es-red)" }}><p className="eyebrow gold">A match in four movements</p><h3>罗德里的一场比赛，是四个连续的动作。</h3><div className="four-stage"><div className="stage"><span className="stage-number">01</span><h4>保护</h4><p>站在中卫之前，先读对手的下一脚。</p></div><div className="stage"><span className="stage-number">02</span><h4>接球</h4><p>在压力到来之前，已经看完身后。</p></div><div className="stage"><span className="stage-number">03</span><h4>推进</h4><p>一脚向前传球，把对手的阵型撕开。</p></div><div className="stage"><span className="stage-number">04</span><h4>出现</h4><p>在第二落点和关键区域完成最后一击。</p></div></div></div></div></section></>;
}

function Career() {
  const items = [["2007", "马德里竞技青训", "11岁进入阿莱蒂青训体系。", "MADRID"], ["2013", "比利亚雷亚尔", "离开马竞，完成自己的青年发展。", "VILLARREAL"], ["2015", "一线队首秀", "在比利亚雷亚尔完成成年队首秀。", "DEBUT"], ["2018", "回到马德里", "马竞重新签回这位中场，赢得欧洲超级杯。", "ATLETI"], ["2019", "曼彻斯特城", "成为瓜迪奥拉体系的长期后腰。", "CITY"], ["2023", "伊斯坦布尔", "欧冠决赛对国际米兰打进制胜球。", "UCL / TREBLE"], ["2024", "欧洲之巅", "欧洲杯最佳球员，随后赢得金球奖。", "EURO / BDOR"], ["2026", "世界杯决赛", "随西班牙进入世界杯决赛。", "SPAIN"]] as const;
  return <><PageHero eyebrow="02 / Career timeline" title="每一次转身，都更接近控制中心。">他的职业轨迹不是突然的爆发，而是从青训、站位、比赛理解到最高舞台的连续积累。</PageHero><section className="section"><div className="container"><div className="timeline">{items.map(([year, title, copy, stat]) => <article className="timeline-item" key={year}><span className="timeline-dot" aria-hidden="true" /><span className="timeline-year">{year}</span><h3>{title}</h3><p>{copy}</p><span className="timeline-stat">{stat}</span></article>)}</div></div></section><section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="section-heading"><div><p className="eyebrow">The through line</p><h2 className="section-title">球队换了，<br />他的任务越来越大。</h2></div><p className="section-copy">从西蒙尼的纪律，到瓜迪奥拉的空间与球权，再到西班牙国家队的节奏控制，罗德里一直在学习如何让身边的人踢得更自由。</p></div></div></section></>;
}

const tactics = { defense: { label: "防守站位", title: "先站对地方，再赢回球权。", copy: "罗德里不靠盲目追球防守。他把自己放在对手最想通过的线路上，让一次潜在的进攻在传球之前就被消解。", bullets: ["保护两名中卫身前的通道", "提前判断第二落点", "用身体而不是冒险铲抢延缓反击"] }, build: { label: "后场出球", title: "接住第一脚球，决定下一层空间。", copy: "当中卫拿球时，他会主动出现在可传位置。接球不是终点，而是让曼城从第一线进入第二线的开关。", bullets: ["在中卫身前提供稳定接应", "用转移球拉开对手横向距离", "在压力下保留向前的选择"] }, press: { label: "压迫下处理", title: "压力越近，观察越早。", copy: "他的优势不只是传球准确，而是接球前已经完成扫描。一次触球，往往足够改变对手的压迫方向。", bullets: ["接球前扫描身后与弱侧", "一脚出球绕过第一道压力", "带球推进迫使中场线后退"] }, attack: { label: "进攻参与", title: "后腰，也可以成为最后的变量。", copy: "罗德里会在恰当时机进入禁区前沿或第二落点区域。欧冠决赛的进球，就是这种判断力的极致版本。", bullets: ["禁区弧顶的远射威胁", "二点球与后插上", "定位球中的身高与对抗"] } } as const;

function Pitch({ mode }: { mode: keyof typeof tactics }) {
  const positions = { defense: ["one", "two", "three", "four", "five"], build: ["one", "two", "three", "four", "five"], press: ["one", "two", "three", "four", "five"], attack: ["one", "two", "three", "four", "five"] };
  return <div className={`pitch pitch-${mode}`} aria-label={`${tactics[mode].label}战术示意图`}><span className="pitch-circle" aria-hidden="true" /><span className="pitch-line a" aria-hidden="true" /><span className="pitch-line b" aria-hidden="true" /><span className="pitch-line c" aria-hidden="true" />{positions[mode].map((position, index) => <span className={`player-dot ${position} ${index === 0 ? "rodri" : ""}`} key={position}>{index === 0 ? "16" : ""}</span>)}<span className="pitch-legend"><span className="legend-dot" /> RODRI / CONTROL</span></div>;
}

function Tactics() {
  const [mode, setMode] = useState<keyof typeof tactics>("defense");
  const current = tactics[mode];
  return <><PageHero eyebrow="03 / Tactics lab" title="把后腰位置，踢成一张地图。">罗德里的核心价值发生在镜头不一定会停留的地方：队友之间的距离、对手的传球线路，以及球权转换的第一秒。</PageHero><section className="section"><div className="container"><div className="tactic-tabs" role="tablist" aria-label="战术分析模块">{(Object.keys(tactics) as Array<keyof typeof tactics>).map((key) => <button className="tab" key={key} type="button" role="tab" aria-selected={mode === key} onClick={() => setMode(key)}>{tactics[key].label}</button>)}</div><div className="tactic-layout"><article className="tactic-copy"><p className="eyebrow">{String(mode).toUpperCase()} / 04</p><h2>{current.title}</h2><p>{current.copy}</p><ul className="tactic-bullets">{current.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></article><Pitch mode={mode} /></div></div></section></>;
}

function Honours() {
  const [scope, setScope] = useState<"club" | "national">("club");
  const clubStats = [["298", "曼城出场"], ["28", "曼城进球"], ["30", "曼城助攻"], ["13", "主要奖杯"]];
  const nationalStats = [["64", "西班牙出场"], ["4", "西班牙进球"], ["2024", "欧洲杯冠军"], ["2026", "世界杯决赛"]];
  const stats = scope === "club" ? clubStats : nationalStats;
  return <><PageHero eyebrow="04 / Honours & data" title="数字不会完整解释他，但会留下证据。">罗德里的数据不是单纯的进球和助攻，而是触球、推进、传入进攻三区，以及一支球队在他缺席时失去的稳定性。</PageHero><section className="section"><div className="container"><div className="section-heading"><div><p className="eyebrow">Career snapshot</p><h2 className="section-title">一眼看见他的<br />影响范围。</h2></div><div className="stats-toggle" role="group" aria-label="选择数据范围"><button className={scope === "club" ? "active" : ""} type="button" onClick={() => setScope("club")}>曼城</button><button className={scope === "national" ? "active" : ""} type="button" onClick={() => setScope("national")}>西班牙</button></div></div><div className="stats-grid">{stats.map(([number, label]) => <div className="stat-card" key={label}><span className="stat-number">{number}</span><span className="stat-label">{label}</span></div>)}</div><p className="proof-note" style={{ marginTop: ".8rem" }}>数据截至 2026.07.04；世界杯动态截至 2026.07.15。</p><table className="metric-table"><thead><tr><th>2023—24 英超指标</th><th>总数</th></tr></thead><tbody><tr><td>触球次数</td><td>3,988</td></tr><tr><td>成功传球</td><td>3,365</td></tr><tr><td>推进传球</td><td>376</td></tr><tr><td>传入进攻三区</td><td>378</td></tr><tr><td>带球推进</td><td>2,513</td></tr></tbody></table></div></section><section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="feature-panel"><p className="eyebrow gold">Trophy wall</p><h3>四座英超、三座联赛杯、两座足总杯，外加欧冠、世俱杯、欧洲超级杯与社区盾。</h3><p>奖杯是结果，结构才是过程。罗德里的价值在于，他让曼城在漫长赛季里反复做出正确选择。</p></div></div></section></>;
}

function Moments() {
  const cards = [["2023 / UCL FINAL", "伊斯坦布尔的那一脚", "面对国际米兰，罗德里在禁区前沿打入全场唯一进球，完成曼城队史首座欧冠。"], ["2024 / EURO R16", "后腰也能打开比赛", "对格鲁吉亚的淘汰赛中，他用进球打开西班牙的晋级路径。"], ["2024 / BALLON D'OR", "当后腰成为世界最佳", "他把一整个赛季的控制力，变成了属于中场球员的最高个人荣誉。"], ["2026 / WORLD CUP", "下一场决赛", "西班牙已经进入世界杯决赛。当前状态模块会随比赛与资料更新。"]] as const;
  return <><PageHero eyebrow="05 / Defining moments" title="有些进球，改变的是一支球队的记忆。">关键时刻不会凭空出现。它们来自站位、耐心、判断，以及在比赛最需要你的时候愿意向前走一步。</PageHero><section className="section"><div className="container"><div className="moment-grid">{cards.map(([year, title, copy]) => <article className="moment-card" key={year}><span className="moment-year">{year}</span><div><h2>{title}</h2><p>{copy}</p></div></article>)}</div></div></section><section className="section" style={{ paddingTop: 0 }}><div className="container"><div className="section-heading"><div><p className="eyebrow">A different kind of star</p><h2 className="section-title">他不是被进球<br />定义的球员。</h2></div><p className="section-copy">但当比赛走到最关键的位置，他总能出现在那里。这也是为什么他的高光时刻看起来偶然，回看却几乎都合乎逻辑。</p></div></div></section></>;
}

function Sources() {
  const sourceList = [["曼城官方", "生涯总览、俱乐部数据、当前动态", "https://www.mancity.com/news/mens/rodri-manchester-city-story-so-far-63917722"], ["UEFA", "欧洲杯最佳球员与赛事数据", "https://www.uefa.com/uefaeuro/history/news/028f-1b5e5d20015d-63e00bbe0723-1000--rodri-named-euro-2024-player-of-the-tournament/"], ["UEFA / Ballon d'Or", "2024金球奖及投票排名", "https://www.uefa.com/uefachampionsleague/news/0292-1c33aa864c69-d47a84004f4d-1000--rodri-wins-2024-men-s-ballon-d-or/"], ["英超官方", "2023—24赛季推进与传球数据", "https://www.premierleague.com/en/news/4061347"], ["FIFA", "2026世界杯西班牙阵容与赛事资料", "https://www.fifa.com/en/articles/spain-squad-announcement-luis-de-la-fuente"]] as const;
  return <><PageHero eyebrow="06 / Source room" title="每个数字，都应该能回到出处。">这个专题把事实与作者分析分开呈现。页面中的统计数据带有日期，赛事动态与历史资料不会混在同一个时间层里。</PageHero><section className="section"><div className="container"><div className="source-list">{sourceList.map(([name, detail, url]) => <div className="source-item" key={name}><div><strong>{name}</strong><br /><span>{detail}</span></div><a href={url} target="_blank" rel="noreferrer">打开来源 ↗</a></div>)}</div><div className="feature-panel" style={{ marginTop: "3rem", background: "var(--es-gold)", color: "var(--ink)" }}><p className="eyebrow" style={{ color: "var(--es-red-deep)" }}>Editorial note</p><h3>真实比赛照片需要获得授权后再替换进视觉位。</h3><p style={{ color: "rgba(23,23,23,.68)" }}>第一版使用 CSS 编辑化主视觉与战术图，确保页面在没有外部图片依赖时也能完整运行。后续可将授权照片放入 public/assets，并保留图片来源标注。</p></div></div></section></>;
}

export function SitePage({ page }: { page: PageKey }) {
  const content = { home: <Home />, profile: <Profile />, career: <Career />, tactics: <Tactics />, honours: <Honours />, moments: <Moments />, sources: <Sources /> }[page];
  return <Shell active={page}>{content}</Shell>;
}
