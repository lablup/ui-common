import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{D as t,E as n,Gr as r,mi as i,pi as a}from"./iframe-CaksaHJD.js";import{n as o,t as s}from"./Icon-BTfzd7O-.js";import{n as c,t as l}from"./Text-D0WfsDiC.js";import{r as u,t as d}from"./Button-DDIebbX7.js";import{n as f,t as p}from"./Heading-CAshqzaU.js";var m,h;function g(){return(g=e((()=>{t(),m={name:`wifi-off`,size:24,node:[[`path`,{d:`M12 20h.01`,key:`zekei9`}],[`path`,{d:`M8.5 16.429a5 5 0 0 1 7 0`,key:`1bycff`}],[`path`,{d:`M5 12.859a10 10 0 0 1 5.17-2.69`,key:`1dl1wf`}],[`path`,{d:`M19 12.859a10 10 0 0 0-2.007-1.523`,key:`4k23kn`}],[`path`,{d:`M2 8.82a15 15 0 0 1 4.177-2.643`,key:`1grhjp`}],[`path`,{d:`M22 8.82a15 15 0 0 0-11.288-3.764`,key:`z3jwby`}],[`path`,{d:`m2 2 20 20`,key:`1ooewy`}]]},m.node,h=n(m)})))()}function _({tone:e=`danger`,icon:t,title:n,message:r,primaryAction:i,secondaryAction:a,className:o=``,showIcon:c=!0}){let u=[`uic-error-state`,`uic-error-state--${e}`,o].filter(Boolean).join(` `);return(0,v.jsxs)(`div`,{className:u,role:`alert`,"aria-live":`polite`,children:[c&&(0,v.jsx)(`div`,{className:`uic-error-state__icon`,"aria-hidden":`true`,children:t??(0,v.jsx)(s,{icon:`error`})}),(0,v.jsx)(p,{level:2,className:`uic-error-state__title`,children:n}),(0,v.jsx)(l,{as:`p`,color:`secondary`,className:`uic-error-state__message`,children:r}),(i||a)&&(0,v.jsxs)(`div`,{className:`uic-error-state__actions`,children:[i&&(0,v.jsx)(d,{variant:`primary`,label:i.label,onClick:()=>i.onClick(),className:`uic-error-state__action uic-error-state__action--primary`}),a&&(0,v.jsx)(d,{variant:`secondary`,label:a.label,onClick:()=>a.onClick(),className:`uic-error-state__action uic-error-state__action--secondary`})]})]})}var v;function y(){return(y=e((()=>{u(),f(),o(),c(),v=r()})))()}var b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{a(),g(),y(),b=r(),i(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/ErrorState`,component:_,args:{title:`Something went wrong`,message:`The data could not be loaded. Try again in a moment.`,primaryAction:{label:`Retry`,onClick:x()}},argTypes:{icon:{control:!1},tone:{control:`inline-radio`,options:[`danger`,`warning`,`accent`]}}},C={},w={render:e=>(0,b.jsx)(`div`,{style:{display:`grid`,gap:24},children:[`danger`,`warning`,`accent`].map(t=>(0,b.jsx)(_,{...e,tone:t,title:`Tone: ${t}`},t))})},T={args:{tone:`warning`,title:`Connection error`,message:`Could not reach the server. Check your network and try again.`,primaryAction:{label:`Retry`,onClick:x()},secondaryAction:{label:`View logs`,onClick:x()}}},E={args:{tone:`warning`,title:`You are offline`,message:`Reconnect to the network to continue.`,icon:(0,b.jsx)(h,{size:32})}},D={args:{showIcon:!1}},O={args:{primaryAction:void 0}},k=[`Default`,`Tones`,`WithSecondaryAction`,`CustomIcon`,`WithoutIcon`,`WithoutActions`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "grid", gap: 24 }}>
      {(["danger", "warning", "accent"] as const).map((tone) => (
        <ErrorState key={tone} {...args} tone={tone} title={\`Tone: \${tone}\`} />
      ))}
    </div>
  ),
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "warning",
    title: "Connection error",
    message: "Could not reach the server. Check your network and try again.",
    primaryAction: { label: "Retry", onClick: fn() },
    secondaryAction: { label: "View logs", onClick: fn() },
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    tone: "warning",
    title: "You are offline",
    message: "Reconnect to the network to continue.",
    icon: <WifiOff size={32} />,
  },
}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { showIcon: false },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { primaryAction: undefined },
}`,...O.parameters?.docs?.source}}}})))()}A();export{E as CustomIcon,C as Default,w as Tones,T as WithSecondaryAction,O as WithoutActions,D as WithoutIcon,k as __namedExportsOrder,S as default};