import D from "../content/home.json";

export const HERO = D.hero;
export const INTRO = D.intro;
export const SERV = D.serv;
export const WHY = { ...D.why, items: D.why.items.map((i) => [i.t, i.d]) };
export const WHO = D.who;
export const PROCESS = { ...D.process, steps: D.process.steps.map((i) => [i.t, i.d]) };
export const LOCAL = D.local;
export const CTA = D.cta;
export const FOOT = D.foot;
export const TOOLS = D.tools;
export const SKILLS = D.skills;


export const WORKS = D.works;
