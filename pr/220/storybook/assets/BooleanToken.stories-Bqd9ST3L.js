import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t}from"./iframe-BR3D-ynJ.js";import{n,t as r}from"./useUicTranslator-DwimEXUm.js";import{n as i,t as a}from"./Token-CZ_qkaZp.js";function o({value:e,trueLabel:t,falseLabel:r,fallback:i=`-`}){let o=n();return typeof e==`boolean`?e?(0,s.jsx)(a,{color:`green`,label:t??o(`uic.BooleanToken.true`)}):(0,s.jsx)(a,{color:`default`,label:r??o(`uic.BooleanToken.false`)}):i}var s;function c(){return(c=e((()=>{i(),r(),s=t(),o.displayName=`BooleanToken`})))()}var l,u,d,f,p,m,h;function g(){return(g=e((()=>{c(),l=t(),u={title:`Components/BooleanToken`,component:o,args:{value:!0}},d={},f={render:e=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,l.jsx)(o,{...e,value:!0}),(0,l.jsx)(o,{...e,value:!1}),(0,l.jsx)(o,{...e,value:null})]})},p={render:e=>(0,l.jsxs)(`div`,{style:{display:`flex`,gap:12,alignItems:`center`},children:[(0,l.jsx)(o,{...e,value:!0,trueLabel:`Enabled`,falseLabel:`Disabled`}),(0,l.jsx)(o,{...e,value:!1,trueLabel:`Enabled`,falseLabel:`Disabled`})]})},m={args:{value:null,fallback:`Not set`}},h=[`Default`,`Values`,`CustomLabels`,`CustomFallback`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <BooleanToken {...args} value={true} />
      <BooleanToken {...args} value={false} />
      <BooleanToken {...args} value={null} />
    </div>
  ),
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
      <BooleanToken {...args} value={true} trueLabel="Enabled" falseLabel="Disabled" />
      <BooleanToken {...args} value={false} trueLabel="Enabled" falseLabel="Disabled" />
    </div>
  ),
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: { value: null, fallback: "Not set" },
}`,...m.parameters?.docs?.source}}}})))()}g();export{m as CustomFallback,p as CustomLabels,d as Default,f as Values,h as __namedExportsOrder,u as default};