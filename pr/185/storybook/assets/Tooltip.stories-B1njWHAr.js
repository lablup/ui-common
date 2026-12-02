import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,f as r,p as i,t as a}from"./themeProps-pzDj2pDk.js";import{n as o,t as s}from"./Tooltip-DsVy_lcH.js";import{n as c,t as l}from"./createLucideIcon-BXqG86fR.js";import{C as u,S as d,_ as f,c as p,g as m,l as h,n as g,r as _}from"./iframe-C97QsqPa.js";import{n as v}from"./mergeProps-DHkqklmt.js";import{n as y,t as b}from"./Text-DTxRQcDA.js";import{i as x,r as S}from"./useComponentTranslator-BEare0k4.js";import{n as C,t as w}from"./Button-BIxFFzbt.js";import{n as T,t as E}from"./Stack-CU0DX4lQ.js";import{n as D,t as O}from"./HStack-C2mt9gZB.js";var k,A;function j(){return(j=e((()=>{c(),k={name:`terminal`,size:24,node:[[`path`,{d:`M12 19h8`,key:`baeox8`}],[`path`,{d:`m4 17 6-6-6-6`,key:`1yngyt`}]]},k.node,A=l(k)})))()}function M({children:e,color:t=`primary`,size:r,xstyle:a,className:o,style:s,ref:c,...l}){return(0,N.jsx)(`code`,{ref:c,dir:`ltr`,...l,...v(n(`code`,{color:t,size:r}),i(P.base,F[t],r&&I[r],a),o,s),children:e})}var N,P,F,I;function L(){return(L=e((()=>{r(),a(),N=t(),P={base:{kMv6JI:`x9m5x89`,kGuDYH:`xp03k98`,kLWn49:`x15bjb6t`,kWkggS:`xwmxj5m`,kg3NbH:`x7a5moj`,k8WAf4:`x1hp7d8q`,kaIpWk:`xx3sua9`,kHjlTd:`x1mzt3pk`,kTgw9:`x13faqbe`,$$css:!0}},F={primary:{kMwMTN:`x1tgivj0`,$$css:!0},secondary:{kMwMTN:`xv1l7n4`,$$css:!0},inherit:{kMwMTN:`x1heor9g`,$$css:!0}},I={inherit:{kGuDYH:`x1qlqyl8`,kLWn49:`x15bjb6t`,$$css:!0}},M.displayName=`Code`})))()}var R,z,B,V,H,U,W;function G(){return(G=e((()=>{f(),j(),C(),L(),D(),x(),T(),y(),u(),p(),g(),o(),R=t(),{fn:z}=__STORYBOOK_MODULE_TEST__,B={title:`Components/Tooltip`,component:s,args:{content:`Copies the command to the clipboard.`,isOpen:!0,onOpenChange:z(),children:(0,R.jsx)(w,{label:`Copy`})},argTypes:{content:{control:!1},children:{control:!1}},decorators:[e=>(0,R.jsx)(`div`,{style:{paddingBlock:64,paddingInline:16},children:(0,R.jsx)(e,{})})],parameters:{docs:{description:{component:`Astryx's Tooltip with one difference: the bubble is a dark surface on every
page, and its content renders in \`MediaTheme mode="dark"\`. A code box, an
icon and a ghost button read their own tokens, so on Astryx's Tooltip they
took the page's side and came out dark on the dark bubble of a light page.
A theme styles tooltip content through \`onDark\`.`}}}},V={},H=(0,R.jsxs)(E,{gap:1,children:[(0,R.jsxs)(O,{gap:1,align:`center`,children:[(0,R.jsx)(S,{icon:A,color:`secondary`,size:`sm`}),(0,R.jsx)(b,{children:`Run it in the session terminal:`})]}),(0,R.jsx)(M,{children:`pnpm install --frozen-lockfile`}),(0,R.jsx)(O,{gap:1,align:`center`,children:(0,R.jsx)(w,{variant:`ghost`,size:`sm`,icon:(0,R.jsx)(m,{size:`1em`}),label:`Copy`})})]}),U={render:function(e,{globals:t}){let n=t.themeStyle===`neutral`?h:_;return(0,R.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 360px)`},children:[`light`,`dark`].map(t=>(0,R.jsx)(d,{theme:n,mode:t,children:(0,R.jsx)(`div`,{style:{background:`var(--color-background-body)`,display:`flex`,justifyContent:`center`,paddingBlockStart:140,paddingBlockEnd:24},children:(0,R.jsx)(s,{...e,content:H,placement:`above`,children:(0,R.jsx)(w,{label:`${t} page`})})})},t))})}},W=[`Default`,`RichContentLightAndDark`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{}`,...V.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  render: function Render(args, {
    globals
  }) {
    const theme = globals.themeStyle === "neutral" ? neutralTheme : lablupTheme;
    return <div style={{
      display: "grid",
      gridTemplateColumns: "repeat(2, 360px)"
    }}>
        {(["light", "dark"] as const).map(mode => <Theme key={mode} theme={theme} mode={mode}>
            <div style={{
          background: "var(--color-background-body)",
          display: "flex",
          justifyContent: "center",
          paddingBlockStart: 140,
          paddingBlockEnd: 24
        }}>
              <Tooltip {...args} content={richContent} placement="above">
                <Button label={\`\${mode} page\`} />
              </Tooltip>
            </div>
          </Theme>)}
      </div>;
  }
}`,...U.parameters?.docs?.source},description:{story:`A code box, an icon and a ghost button inside the bubble, on a light and a
dark page side by side. The bubble is dark on both, and each part keeps its
contrast against it.`,...U.parameters?.docs?.description}}}})))()}G();export{V as Default,U as RichContentLightAndDark,W as __namedExportsOrder,B as default};