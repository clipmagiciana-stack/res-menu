import React from "react";
import {createRoot} from "react-dom/client";
import {Theme} from "@astryxdesign/core/theme";
import {neutralTheme} from "@astryxdesign/theme-neutral/built";
import {Button} from "@astryxdesign/core/Button";
import "@astryxdesign/theme-neutral/fonts.css";
import "@astryxdesign/core/reset.css";
import "@astryxdesign/core/astryx.css";
import "@astryxdesign/theme-neutral/theme.css";

const studio = location.pathname.endsWith("admin.html");
function Tools() {
  const [compact, setCompact] = React.useState(false);
  function toggleLayout() {
    document.body.classList.toggle("compact-menu", !compact);
    setCompact(!compact);
  }
  return <Theme theme={neutralTheme}>
    {studio ? <><Button size="sm" variant="primary" label="+ Add dish" onClick={() => window.openProduct(["", "#all"].includes(location.hash) ? "starters" : location.hash.slice(1) ,"new")} /><Button size="sm" label="Preview menu ↗" onClick={() => window.open("./", "_blank", "noopener")} /></>
      : <Button size="sm" label={compact ? "Full view" : "Compact view"} onClick={toggleLayout} />}
  </Theme>;
}
const tools = document.createElement("div");
tools.className = "menu-tools";
const shadow = tools.attachShadow({mode:"open"});
const style = document.createElement("link");
style.rel = "stylesheet";
style.href = "/design.css";
const container = document.createElement("div");
container.style.cssText = "display:flex;gap:8px;align-items:center";
shadow.append(style, container);
createRoot(container).render(<Tools/>);
function attachTools() {
  const parent = document.querySelector(".filter-bar");
  if (parent && !tools.isConnected) parent.append(tools);
}
attachTools();
new MutationObserver(attachTools).observe(document.getElementById("root"), {childList:true,subtree:true});
