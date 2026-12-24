import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,si as n}from"./iframe-CyCW1Gb3.js";import{n as r,t as i}from"./StatCard-Y3TJBYDz.js";import{a,t as o}from"./helpers-Dd3tuSUP.js";function s({children:e,wrap:t=`wrap`,rowGap:n=`var(--spacing-8)`,columnGap:r=`var(--spacing-12)`,dividerWidth:i=1,dividerColor:a,dividerInset:o=0,itemStyle:s,className:d,style:f}){let p=c.Children.toArray(e).filter(Boolean),m=(0,c.useRef)(null),h=(0,c.useRef)([]),[g,_]=(0,c.useState)([]),v=(0,c.useRef)(()=>{});return v.current=()=>{let e=h.current.slice(0,p.length).filter(e=>e!==null),t=e.map((t,n)=>n===e.length-1||e[n+1].offsetTop>t.offsetTop);_(e=>e.length===t.length&&e.every((e,n)=>e===t[n])?e:t)},(0,c.useLayoutEffect)(()=>{h.current.length=p.length,v.current()},[p.length]),(0,c.useLayoutEffect)(()=>{let e=m.current;if(!e)return;let t=()=>v.current(),n=new ResizeObserver(t);n.observe(e);let r=new ResizeObserver(t);h.current.forEach(e=>e&&r.observe(e));let i=new MutationObserver(t);return i.observe(e,{childList:!0,subtree:!0,attributes:!0}),window.addEventListener(`resize`,t),t(),()=>{n.disconnect(),r.disconnect(),i.disconnect(),window.removeEventListener(`resize`,t)}},[]),(0,l.jsx)(`div`,{ref:m,className:[`uic-divided-row`,d].filter(Boolean).join(` `),style:{flexWrap:t,rowGap:u(n),columnGap:u(r),"--divided-row-column-gap":u(r),...f},children:p.map((e,t)=>(0,l.jsxs)(`div`,{ref:e=>{h.current[t]=e},className:`uic-divided-row__item`,style:s,children:[e,(0,l.jsx)(`span`,{"aria-hidden":!0,className:`uic-divided-row__divider`,style:{top:o,bottom:o,width:i,background:a,visibility:g[t]??t===p.length-1?`hidden`:`visible`}})]},(0,c.isValidElement)(e)&&e.key!==null?e.key:t))})}var c,l,u;function d(){return(d=e((()=>{c=n(),l=t(),u=e=>typeof e==`number`?`${e}px`:e,s.displayName=`DividedRow`})))()}var f,p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{r(),d(),o(),f=t(),p=[{label:`CPU`,value:`4 cores`},{label:`Memory`,value:`16 GiB`},{label:`Storage`,value:`120 GiB`},{label:`Accelerators`,value:`2`},{label:`Uptime`,value:`3 days`}].map(e=>(0,f.jsxs)(`div`,{children:[(0,f.jsx)(`div`,{children:e.label}),(0,f.jsx)(`strong`,{children:e.value})]},e.label)),m={title:`Components/DividedRow`,component:s,args:{children:p},argTypes:{wrap:{control:`inline-radio`,options:[`wrap`,`nowrap`]}}},h={},g={decorators:[a(360)]},_={args:{wrap:`nowrap`,columnGap:24}},v={args:{dividerWidth:2,dividerInset:6,columnGap:32,rowGap:16}},y={args:{columnGap:24,children:[(0,f.jsx)(i,{label:`Active sessions`,value:128,emphasis:`compact`},`sessions`),(0,f.jsx)(i,{label:`Queued`,value:7,emphasis:`compact`,tone:`warning`},`queued`),(0,f.jsx)(i,{label:`Failed`,value:2,emphasis:`compact`,tone:`danger`},`failed`)]}},b=[`Default`,`Wrapped`,`NoWrap`,`CustomDivider`,`WithStatCards`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  decorators: [withMaxWidth(360)],
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { wrap: "nowrap", columnGap: 24 },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { dividerWidth: 2, dividerInset: 6, columnGap: 32, rowGap: 16 },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    columnGap: 24,
    children: [
      <StatCard
        key="sessions"
        label="Active sessions"
        value={128}
        emphasis="compact"
      />,
      <StatCard
        key="queued"
        label="Queued"
        value={7}
        emphasis="compact"
        tone="warning"
      />,
      <StatCard
        key="failed"
        label="Failed"
        value={2}
        emphasis="compact"
        tone="danger"
      />,
    ],
  },
}`,...y.parameters?.docs?.source}}}})))()}x();export{v as CustomDivider,h as Default,_ as NoWrap,y as WithStatCards,g as Wrapped,b as __namedExportsOrder,m as default};