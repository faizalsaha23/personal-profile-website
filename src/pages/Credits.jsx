import '../styles/badge.scss';
const items = [
  'React – https://react.dev', 'Vite – https://vitejs.dev', 'React Router – https://reactrouter.com',
  'Sass – https://sass-lang.com', 'MDN Web Docs – https://developer.mozilla.org',
  'Google Fonts: Space Grotesk, Unbounded, JetBrains Mono – https://fonts.google.com',
  'W3C HTML Validator – https://validator.w3.org  |  CSS Validator – https://jigsaw.w3.org/css-validator',
  'Night-meet background photo and car information: PASTE SOURCE HERE',
  'Class notes: MOBPROG Week 5 Day 02 React Website project (APC)',
  'AI assistance (Google Gemini): PASTE YOUR GEMINI CHAT LINK HERE',
  'AI assistance (Claude by Anthropic): PASTE YOUR CLAUDE CHAT LINK HERE',
];
export default function Credits() {
  return (<section><h2>Resource Documentation</h2>
    <ul className="credit-list">{items.map((x, i) => <li className="panel" key={i}>{x}</li>)}</ul></section>);
}
