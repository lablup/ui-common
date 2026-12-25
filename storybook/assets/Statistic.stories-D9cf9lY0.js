import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t}from"./iframe-DHBHpm9P.js";import{n,t as r}from"./Text-vX1ZXgbv.js";import{n as i,t as a}from"./HStack-Bjhyt5O5.js";import{n as o,t as s}from"./VStack-DDjDhYW0.js";import{n as c,t as l}from"./useUicTranslator-Bo_BkAHf.js";import{n as u,t as d}from"./Tooltip-bUrgtVzi.js";function f({steps:e,percent:t,isPlaceholder:n,color:r,label:i}){let a=Math.round(t/100*e);return(0,m.jsx)(`div`,{className:`uic-statistic__steps`,role:`progressbar`,"aria-label":i,"aria-valuenow":t,"aria-valuemin":0,"aria-valuemax":100,children:Array.from({length:e},(e,t)=>(0,m.jsx)(`span`,{className:n?`uic-statistic__step uic-statistic__step--placeholder`:t<a?`uic-statistic__step uic-statistic__step--filled`:`uic-statistic__step`,style:n||t>=a?void 0:{backgroundColor:r}},t))})}function p({label:e,value:t,total:n,unit:i=``,precision:o=2,infinityLabel:l=`∞`,progressMode:u=`hidden`,progressSteps:p=20,color:h,unlimitedLabel:g,className:_,...v}){let y=c(),b=e=>Number.isFinite(e)?parseFloat(e.toFixed(o)).toString():l,x=t===void 0?void 0:b(t),S=n===void 0?void 0:b(n),C=u===`hidden`||n===void 0||n===1/0?0:n===0?t===0?0:100:t===void 0||!Number.isFinite(t)||!Number.isFinite(n)?100:Math.round(t/n*100),w=typeof e==`string`?e:`usage`,T=h?{color:h}:void 0;return(0,m.jsxs)(s,{align:`start`,className:[`uic-statistic`,_].filter(Boolean).join(` `),...v,children:[(0,m.jsx)(r,{size:`lg`,color:`secondary`,display:`block`,className:`uic-statistic__label`,children:e}),(0,m.jsx)(a,{gap:1,align:`end`,className:`uic-statistic__row`,children:t!==void 0&&!Number.isFinite(t)?(0,m.jsx)(r,{className:`uic-statistic__value`,children:g??y(`uic.Statistic.unlimited`)}):(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(r,{className:`uic-statistic__value`,style:T,children:x}),i&&(0,m.jsx)(r,{color:`secondary`,children:i})]})}),u===`visible`&&n!==void 0?(0,m.jsx)(d,{content:`${x} ${i} / ${S} ${i}`,children:(0,m.jsx)(f,{steps:p,percent:C,color:h,label:w})}):u===`placeholder`?(0,m.jsx)(f,{isPlaceholder:!0,steps:p,percent:0,label:w}):null]})}var m;function h(){return(h=e((()=>{i(),o(),n(),u(),l(),m=t(),p.displayName=`Statistic`})))()}var g,_,v,y,b,x,S,C,w;function T(){return(T=e((()=>{h(),g=t(),_={title:`Components/Statistic`,component:p,args:{label:`Memory`,value:12,total:64,unit:`GiB`},argTypes:{progressMode:{control:`inline-radio`,options:[`hidden`,`placeholder`,`visible`]}}},v={},y={render:e=>(0,g.jsx)(`div`,{style:{display:`flex`,gap:32},children:[`hidden`,`placeholder`,`visible`].map(t=>(0,g.jsx)(p,{...e,progressMode:t},t))})},b={args:{label:`Accelerators`,value:3,total:8,unit:``,progressMode:`visible`,progressSteps:8}},x={args:{label:`Disk`,value:1.8,total:2,unit:`TiB`,progressMode:`visible`,color:`var(--color-error)`}},S={args:{label:`Load average`,value:3.14159,total:void 0,unit:``,precision:3}},C={args:{label:`Quota`,value:1/0,total:1/0,progressMode:`visible`}},w=[`Default`,`ProgressModes`,`CustomSteps`,`CustomColor`,`Precision`,`Unlimited`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <div style={{ display: "flex", gap: 32 }}>
      {(["hidden", "placeholder", "visible"] as const).map((progressMode) => (
        <Statistic key={progressMode} {...args} progressMode={progressMode} />
      ))}
    </div>
  ),
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Accelerators",
    value: 3,
    total: 8,
    unit: "",
    progressMode: "visible",
    progressSteps: 8,
  },
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Disk",
    value: 1.8,
    total: 2,
    unit: "TiB",
    progressMode: "visible",
    color: "var(--color-error)",
  },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Load average",
    value: 3.14159,
    total: undefined,
    unit: "",
    precision: 3,
  },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { label: "Quota", value: Infinity, total: Infinity, progressMode: "visible" },
}`,...C.parameters?.docs?.source}}}})))()}T();export{x as CustomColor,b as CustomSteps,v as Default,S as Precision,y as ProgressModes,C as Unlimited,w as __namedExportsOrder,_ as default};