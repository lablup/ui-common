import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r}from"./iframe-DNPTG35s.js";import{r as i,t as a}from"./helpers-CgWDPKzB.js";import{n as o,t as s}from"./FileInput-Cmg__yaY.js";function c(e){let[t,n]=i(e.value??null);return(0,l.jsx)(s,{...e,value:t,onChange:t=>{n(t),e.onChange?.(t)}})}var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{n(),o(),a(),l=t(),r(),{fn:u}=__STORYBOOK_MODULE_TEST__,d={title:`Forks/FileInput`,component:s,args:{label:`Attachment`,value:null,onChange:u(),onBlur:u()},render:e=>(0,l.jsx)(c,{...e}),parameters:{docs:{description:{component:"The fork's fix: `aria-describedby` and the focus handlers reach the trigger\nbutton. `Hint` describes the trigger with a passed `aria-describedby`."}}}},f={},p={args:{isMultiple:!0,accept:`image/*`}},m={render:e=>(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(`p`,{id:`file-hint`,children:`PNG or JPEG, up to 5 MB.`}),(0,l.jsx)(c,{...e,"aria-describedby":`file-hint`})]})},h={args:{isDisabled:!0}},g=[`Default`,`Multiple`,`Hint`,`Disabled`],f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: { isMultiple: true, accept: "image/*" },
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <>
      <p id="file-hint">PNG or JPEG, up to 5 MB.</p>
      <FileInputDemo {...args} aria-describedby="file-hint" />
    </>
  ),
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: { isDisabled: true },
}`,...h.parameters?.docs?.source}}}})))()}_();export{f as Default,h as Disabled,m as Hint,p as Multiple,g as __namedExportsOrder,d as default};