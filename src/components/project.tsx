import { FiArrowUpRight, FiBookOpen, FiCode, FiLayers, FiMessageSquare, FiPenTool, FiTerminal, FiCheckSquare } from "react-icons/fi";

import {featured,projects} from "@/work";
const icons = [FiTerminal, FiLayers, FiCheckSquare, FiCode, FiBookOpen, FiMessageSquare, FiPenTool];
export default function Project() {
  return <section id="project">
    <div className="wrap">
      <small>02 / Selected work</small>
      <h2>Projects you can <em>try.</em></h2>
      <div className="workGrid">
        {featured.map(({title, category, url, description}, index) => {
          const Icon = icons[index];
          return (
          <a key={url} href={url} target="_blank" rel="noopener noreferrer">
            <Icon size={28}/><small>{category}</small>
            <h3>{title} <FiArrowUpRight/></h3><p>{description}</p>
          </a>);})}
      </div>
      <details><summary>More projects ({projects.length})</summary>
        {projects.map(p => <a key={p.url} href={p.url} target="_blank" rel="noopener noreferrer">
          <h3>{p.title} <FiArrowUpRight/></h3><p>{p.description}</p>
        </a>)}
      </details>
    </div>
  </section>;
}
