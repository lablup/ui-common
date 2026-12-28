import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t,fi as n,mi as r,pi as i}from"./iframe-BR3D-ynJ.js";import{n as a,t as o}from"./Text-8Owek3V_.js";import{n as s,t as c}from"./VStack-gnmzeR6E.js";import{n as l,t as u}from"./useUicTranslator-DwimEXUm.js";import{a as d,r as f,t as p}from"./helpers-D-Hf3fHY.js";import{n as m,t as h}from"./TextInput-b5gGtrpb.js";import{n as g,t as _}from"./NumberInput-BwCSypAV.js";function v({defaultValue:e,onCommit:t,type:n,placeholder:r,isDisabled:i,status:a,label:o,isLabelHidden:s,width:c,className:u,style:d,controlClassName:f,controlStyle:p,...m}){let g=l(),[v,x]=(0,y.useState)(e??``),S=(0,y.useRef)(null),[C,w]=(0,y.useState)(e);C!==e&&(w(e),x(e??``));let T={...m,label:o??g(`uic.UncontrolledInput.label`),isLabelHidden:s??o===void 0,placeholder:r,isDisabled:i,status:a,width:c,containerClassName:u,containerStyle:d,controlClassName:f,controlStyle:p},E=()=>{if(i)return;let e=S.current??v;S.current=null,t?.(e)};if(n===`number`){let e=v===``?null:Number(v);return(0,b.jsx)(_,{...T,value:e===null||Number.isNaN(e)?null:e,onChange:e=>{let t=e===null?``:String(e);S.current=t,x(t)},onEnter:E,onBlur:E})}return(0,b.jsx)(h,{...T,type:n===`password`||n===`email`?n:`text`,value:v,onChange:x,onEnter:E,onBlur:E})}var y,b;function x(){return(x=e((()=>{y=n(),g(),m(),u(),b=t(),v.displayName=`UncontrolledInput`})))()}function S(e){let[t,n]=f(e.defaultValue??``);return(0,C.jsxs)(c,{gap:2,align:`stretch`,children:[(0,C.jsx)(v,{...e,onCommit:t=>{n(t),e.onCommit?.(t)}}),(0,C.jsxs)(o,{color:`secondary`,children:[`Committed: `,t||`(empty)`]})]})}var C,w,T,E,D,O,k,A,j,M;function N(){return(N=e((()=>{i(),s(),a(),x(),p(),C=t(),r(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={title:`Components/UncontrolledInput`,component:v,args:{label:`Display name`,defaultValue:`Weekly report`,onCommit:w()},argTypes:{type:{control:`inline-radio`,options:[`text`,`number`,`password`,`email`]}},decorators:[d(320)],render:e=>(0,C.jsx)(S,{...e})},E={},D={args:{label:`Page size`,type:`number`,defaultValue:`20`}},O={args:{label:void 0,placeholder:`Search items`,defaultValue:``}},k={args:{label:`Email`,type:`email`,defaultValue:`not-an-email`,status:{type:`error`,message:`Enter a valid email address.`}}},A={args:{isDisabled:!0}},j={render:e=>(0,C.jsxs)(c,{gap:4,align:`stretch`,children:[(0,C.jsx)(v,{...e,label:`Default`,"data-testid":`default-field`}),(0,C.jsx)(v,{...e,label:`maxWidth 150`,style:{maxWidth:150},"data-testid":`max-width-field`}),(0,C.jsx)(v,{...e,label:`Page size`,type:`number`,defaultValue:`20`,style:{maxWidth:150},"data-testid":`max-width-number`})]})},M=[`Default`,`NumberType`,`WithoutLabel`,`WithError`,`Disabled`,`Sized`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { label: "Page size", type: "number", defaultValue: "20" },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { label: undefined, placeholder: "Search items", defaultValue: "" },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    label: "Email",
    type: "email",
    defaultValue: "not-an-email",
    status: { type: "error", message: "Enter a valid email address." },
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: { isDisabled: true },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <VStack gap={4} align="stretch">
      <UncontrolledInput {...args} label="Default" data-testid="default-field" />
      <UncontrolledInput
        {...args}
        label="maxWidth 150"
        style={{ maxWidth: 150 }}
        data-testid="max-width-field"
      />
      <UncontrolledInput
        {...args}
        label="Page size"
        type="number"
        defaultValue="20"
        style={{ maxWidth: 150 }}
        data-testid="max-width-number"
      />
    </VStack>
  ),
}`,...j.parameters?.docs?.source},description:{story:"`style` and `className` size the field: `maxWidth: 150` next to the default, which fills.",...j.parameters?.docs?.description}}}})))()}N();export{E as Default,A as Disabled,D as NumberType,j as Sized,k as WithError,O as WithoutLabel,M as __namedExportsOrder,T as default};