import { useState } from "react";
import { LinkedinLogo, XLogo, EnvelopeSimple } from "@phosphor-icons/react";

export const SOCIAL_LINKS = {
  linkedin: "https://www.linkedin.com/in/gauri-tsering-sharma-053189212/",
  x: "https://x.com/gauri_everybody",
  email: "mailto:gauritseringsharma@gmail.com",
};
const ICONS = { linkedin: LinkedinLogo, x: XLogo, email: EnvelopeSimple };
const LABELS = { linkedin: "LinkedIn", x: "X", email: "Email" };

export function SocialIcon({ name, size = 20 }) {
  const Icon = ICONS[name];
  return Icon ? <Icon size={size} weight="duotone" aria-hidden="true" style={{flexShrink:0}}/> : null;
}

export function SocialIcons({ color, hoverColor, size = 18, gap = 16 }) {
  const [hover, setHover] = useState(null);
  return (
    <div style={{ display:"flex", alignItems:"center", gap, pointerEvents:"auto" }}>
      {Object.entries(SOCIAL_LINKS).map(([key,href]) => {
        const external = href.startsWith("http");
        return <a key={key} href={href} target={external?"_blank":undefined} rel={external?"noreferrer":undefined}
          aria-label={LABELS[key]} title={LABELS[key]} onMouseEnter={()=>setHover(key)} onMouseLeave={()=>setHover(null)}
          onFocus={()=>setHover(key)} onBlur={()=>setHover(null)}
          style={{display:"inline-flex",alignItems:"center",justifyContent:"center",minWidth:24,minHeight:24,color:hover===key?hoverColor:color,transition:"color 250ms ease, transform 250ms ease",transform:hover===key?"translateY(-1px)":"none"}}>
          <SocialIcon name={key} size={size}/>
        </a>;
      })}
    </div>
  );
}
