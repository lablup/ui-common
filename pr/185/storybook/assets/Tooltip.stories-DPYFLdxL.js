import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,f as r,p as i,t as a}from"./themeProps-pzDj2pDk.js";import{M as o,j as s}from"./useTheme-DWvwz3yQ.js";import{n as c,t as l}from"./Tooltip-C2z3sWMB.js";import{n as u,t as d}from"./createLucideIcon-BXqG86fR.js";import{C as f,S as p,_ as m,c as h,g,l as _,n as ee,r as v}from"./iframe-CbHpjfsp.js";import{n as y}from"./mergeProps-DHkqklmt.js";import{n as b,t as x}from"./Text-D9AcRxh9.js";import{i as S,r as C}from"./useComponentTranslator-BEare0k4.js";import{n as w,t as T}from"./Button-B-WD57tC.js";import{n as E,t as D}from"./Stack-CU0DX4lQ.js";import{n as O,t as k}from"./HStack-C2mt9gZB.js";var A,j;function M(){return(M=e((()=>{u(),A={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]},A.node,j=d(A)})))()}function N({children:e,color:t=`primary`,size:r,xstyle:a,className:o,style:s,ref:c,...l}){return(0,P.jsx)(`code`,{ref:c,dir:`ltr`,...l,...y(n(`code`,{color:t,size:r}),i(F.base,I[t],r&&L[r],a),o,s),children:e})}var P,F,I,L;function R(){return(R=e((()=>{r(),a(),P=t(),F={base:{kMv6JI:`x9m5x89`,kGuDYH:`xp03k98`,kLWn49:`x15bjb6t`,kWkggS:`xwmxj5m`,kg3NbH:`x7a5moj`,k8WAf4:`x1hp7d8q`,kaIpWk:`xx3sua9`,kHjlTd:`x1mzt3pk`,kTgw9:`x13faqbe`,$$css:!0}},I={primary:{kMwMTN:`x1tgivj0`,$$css:!0},secondary:{kMwMTN:`xv1l7n4`,$$css:!0},inherit:{kMwMTN:`x1heor9g`,$$css:!0}},L={inherit:{kGuDYH:`x1qlqyl8`,kLWn49:`x15bjb6t`,$$css:!0}},N.displayName=`Code`})))()}function z({args:e,theme:t}){return(0,H.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 360px)`},children:[`light`,`dark`].map(n=>(0,H.jsx)(p,{theme:t,mode:n,children:(0,H.jsx)(`div`,{style:{background:`var(--color-background-body)`,display:`flex`,justifyContent:`center`,paddingBlockStart:140,paddingBlockEnd:24},children:(0,H.jsx)(l,{...e,content:J,placement:`above`,children:(0,H.jsx)(T,{label:`${n} page`})})})},n))})}async function B(e){return G(()=>{let t=[...e.querySelectorAll(`[role="tooltip"]`)];return U(t).toHaveLength(2),t.map(e=>getComputedStyle(e).backgroundColor)})}function V(e){let[t=0,n=0,r=0]=(e.match(/[\d.]+/g)??[]).map(Number),i=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*i(t)+.7152*i(n)+.0722*i(r)}var H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=e((()=>{m(),M(),w(),R(),O(),S(),E(),b(),o(),f(),h(),ee(),c(),H=t(),{expect:U,fn:W,waitFor:G}=__STORYBOOK_MODULE_TEST__,K={title:`Components/Tooltip`,component:l,args:{content:`Copies the command to the clipboard.`,isOpen:!0,onOpenChange:W(),children:(0,H.jsx)(T,{label:`Copy`})},argTypes:{content:{control:!1},children:{control:!1}},decorators:[e=>(0,H.jsx)(`div`,{style:{paddingBlock:64,paddingInline:16},children:(0,H.jsx)(e,{})})],parameters:{docs:{description:{component:`Astryx's Tooltip with one difference: the bubble is a dark surface on every
page, and its content renders in \`MediaTheme mode="dark"\`. A code box, an
icon and a ghost button read their own tokens, so on Astryx's Tooltip they
took the page's side and came out dark on the dark bubble of a light page.
A theme styles tooltip content through \`onDark\`.`}}}},q={},J=(0,H.jsxs)(D,{gap:1,children:[(0,H.jsxs)(k,{gap:1,align:`center`,children:[(0,H.jsx)(C,{icon:j,color:`secondary`,size:`sm`}),(0,H.jsx)(x,{children:`Run it in the session terminal:`})]}),(0,H.jsx)(N,{children:`pnpm install --frozen-lockfile`}),(0,H.jsx)(k,{gap:1,align:`center`,children:(0,H.jsx)(T,{variant:`ghost`,size:`sm`,icon:(0,H.jsx)(g,{size:`1em`}),label:`Copy`})})]}),Y={render:function(e,{globals:t}){return(0,H.jsx)(z,{args:e,theme:t.themeStyle===`neutral`?_:v})},play:async({canvasElement:e})=>{for(let t of await B(e))U(t).toMatch(/^rgb\(/),U(V(t)).toBeLessThan(.05)}},X=s({name:`tooltip-page-bubble`,extends:v,components:{tooltip:{base:{backgroundColor:`light-dark(rgba(0, 0, 0, 0.85), #424242)`}}}}),Z={render:function(e){return(0,H.jsx)(z,{args:e,theme:X})},play:async({canvasElement:e})=>{U(await B(e)).toEqual([`rgba(0, 0, 0, 0.85)`,`rgb(66, 66, 66)`])}},Q=[`Default`,`RichContentLightAndDark`,`ThemedBubble`],q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{}`,...q.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: function Render(args, {
    globals
  }) {
    return <BothPages args={args} theme={globals.themeStyle === "neutral" ? neutralTheme : lablupTheme} />;
  },
  play: async ({
    canvasElement
  }) => {
    for (const background of await bubbleBackgrounds(canvasElement)) {
      // Opaque: an invalid background (a value the consumer cannot resolve)
      // paints transparent, and transparent is "dark" by luminance alone.
      expect(background).toMatch(/^rgb\\(/);
      expect(luminance(background)).toBeLessThan(0.05);
    }
  }
}`,...Y.parameters?.docs?.source},description:{story:`A code box, an icon and a ghost button inside the bubble, on a light and a
dark page side by side. The bubble is dark on both (a step above the page
body on the dark one), and each part keeps its contrast against it.`,...Y.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    return <BothPages args={args} theme={pageBubbleTheme} />;
  },
  play: async ({
    canvasElement
  }) => {
    expect(await bubbleBackgrounds(canvasElement)).toEqual(["rgba(0, 0, 0, 0.85)", "rgb(66, 66, 66)"]);
  }
}`,...Z.parameters?.docs?.source},description:{story:"A theme's `components.tooltip` background wins over ui-common's default, and\nits `light-dark()` follows the page: here a step lighter on the dark page.",...Z.parameters?.docs?.description}}}})))()}$();export{q as Default,Y as RichContentLightAndDark,Z as ThemedBubble,Q as __namedExportsOrder,K as default};