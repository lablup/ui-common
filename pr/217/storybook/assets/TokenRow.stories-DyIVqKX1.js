import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t}from"./iframe-SG-LnNbZ.js";import{n,t as r}from"./HStack-B4u9f6dE.js";import{n as i,t as a}from"./useUicTranslator-Dq1ua5iu.js";import{n as o,t as s}from"./Token-Djj0R7R5.js";function c({items:e,maxCount:t=3,totalCount:n,color:a,emptyText:o=`-`,moreLabel:c,className:u,...d}){let f=i(),p=e.slice(0,t),m=Math.max((n??e.length)-p.length,0);return p.length===0?(0,l.jsx)(l.Fragment,{children:o}):(0,l.jsxs)(r,{gap:1,align:`center`,wrap:`wrap`,className:[`uic-token-row`,u].filter(Boolean).join(` `),...d,children:[p.map((e,t)=>(0,l.jsx)(s,{color:a,label:e.label},e.key??`${e.label}-${t}`)),m>0?(0,l.jsx)(`span`,{className:`uic-token-row__more`,children:c?c(m):f(`uic.TokenRow.more`,{count:m})}):null]})}var l;function u(){return(u=e((()=>{n(),o(),a(),l=t(),c.displayName=`TokenRow`})))()}var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{u(),d=t(),f=[`frontend`,`backend`,`staging`,`nightly`,`experimental`].map(e=>({key:e,label:e})),p=[`default`,`red`,`orange`,`yellow`,`green`,`teal`,`cyan`,`blue`,`purple`,`pink`,`gray`],m={title:`Components/TokenRow`,component:c,args:{items:f},argTypes:{color:{control:`select`,options:p}}},h={},g={args:{items:f.slice(0,3)}},_={args:{items:f.slice(0,2),maxCount:2,totalCount:42}},v={render:e=>(0,d.jsx)(`div`,{style:{display:`grid`,gap:8},children:p.map(t=>(0,d.jsx)(c,{...e,color:t},t))})},y={args:{moreLabel:e=>`+${e}`}},b={args:{items:[]}},x=[`Default`,`AllShown`,`WithTotalCount`,`Colors`,`CustomMoreLabel`,`Empty`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { items: TAGS.slice(0, 3) },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { items: TAGS.slice(0, 2), maxCount: 2, totalCount: 42 },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "grid", gap: 8 }}>
      {COLORS.map((color) => (
        <TokenRow key={color} {...args} color={color} />
      ))}
    </div>
  ),
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:"{\n  args: { moreLabel: (count) => `+${count}` },\n}",...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { items: [] },
}`,...b.parameters?.docs?.source}}}})))()}S();export{g as AllShown,v as Colors,y as CustomMoreLabel,h as Default,b as Empty,_ as WithTotalCount,x as __namedExportsOrder,m as default};