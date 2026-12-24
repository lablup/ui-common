import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t,fi as n,mi as r,pi as i}from"./iframe-CaksaHJD.js";import{n as a,t as o}from"./useMergedRefs-CFvcMLrm.js";import{i as s,r as c}from"./BaseTypeahead-CvSG1iuW.js";import{n as l,t as u}from"./useUicTranslator-BDJPTC6L.js";import{n as d,t as f}from"./Tokenizer-cPIEpF21.js";import{a as p,t as m}from"./helpers-DUjpBdDq.js";import{a as h,r as g,t as _}from"./formControl-9h-T2daa.js";import{i as v,n as y,r as b,t as x}from"./formControlStories-pK4qt8m3.js";function S(e){return e.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`)}function C(e){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,`value`)?.set?.call(e,``),e.dispatchEvent(new Event(`input`,{bubbles:!0}))}function w({value:e,defaultValue:t,onChange:n,tokenSeparators:r,renderItem:i,onKeyDown:o,onBlur:s,ref:u,...d}){let p=l(),[m,g]=h(e,t,n,_),v=m??_,y=(0,T.useRef)(null),b=a(y,u),x=(0,T.useMemo)(()=>v.map(e=>({id:e,label:e})),[v]),w=e=>(r?.length?e.split(new RegExp(r.map(S).join(`|`))):[e]).map(e=>e.trim()).filter(Boolean),O=e=>{let t=[...new Set(e)],n=d.maxEntries==null?t:t.slice(0,Math.max(d.maxEntries,v.length));(n.length!==v.length||n.some((e,t)=>e!==v[t]))&&g(n)},k=e=>{e.value.trim()&&(O([...v,...w(e.value)]),C(e))},A=e=>{o?.(e);let t=e.target;!r?.includes(e.key)||!(t instanceof HTMLInputElement)||e.altKey||e.ctrlKey||e.metaKey||e.nativeEvent.isComposing||(e.preventDefault(),k(t))},j=e=>{y.current&&k(y.current),s?.(e)};return(0,E.jsx)(f,{...d,ref:b,value:x,onChange:e=>O(e.flatMap(e=>v.includes(e.label)?[e.label]:w(e.label))),searchSource:D,hasCreate:!0,renderItem:i??(e=>{let t=e.auxiliaryData?.__createdValue;return(0,E.jsx)(c,{item:typeof t==`string`?{...e,label:p(`uic.TagsInput.create`,{value:t})}:e})}),debounceMs:d.debounceMs??0,onKeyDown:A,onBlur:j})}var T,E,D;function O(){return(O=e((()=>{T=n(),o(),s(),u(),g(),d(),E=t(),D={search:()=>[],bootstrap:()=>[]}})))()}var k,A,j,M,N,P,F,I,L,R,z,B,V;function H(){return(H=e((()=>{i(),k=n(),O(),v(),m(),A=t(),r(),{fn:j}=__STORYBOOK_MODULE_TEST__,M={title:`Form Controls/TagsInput`,component:w,args:{"aria-label":`Ports`,tokenSeparators:[`,`,` `],placeholder:`8080`,onChange:j()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[p(400)],parameters:{docs:{description:{component:"TagsInput on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},N={},P={render:function(e){let[t,n]=(0,k.useState)([`8080`,`8443`]);return(0,A.jsxs)(A.Fragment,{children:[(0,A.jsx)(w,{...e,value:t,onChange:e=>n(e)}),(0,A.jsx)(b,{value:t})]})}},F={render:e=>(0,A.jsx)(y,{render:t=>(0,A.jsx)(w,{...e,"aria-label":`Ports (${t})`,status:t})})},I={args:{disabled:!0}},L={render:()=>(0,A.jsx)(x,{label:`Ports`,extra:`Separate values with a comma or a space.`,children:(0,A.jsx)(w,{tokenSeparators:[`,`,` `],placeholder:`8080`})})},R={render:()=>(0,A.jsx)(x,{label:`Ports`,extra:`Separate values with a comma or a space.`,initialValue:[`8080`,`8443`],children:(0,A.jsx)(w,{tokenSeparators:[`,`,` `],placeholder:`8080`})})},z={render:()=>(0,A.jsx)(x,{label:`Ports`,extra:`Separate values with a comma or a space.`,validateTrigger:`onBlur`,children:(0,A.jsx)(w,{tokenSeparators:[`,`,` `],placeholder:`8080`})})},B={render:()=>(0,A.jsx)(x,{label:`Ports`,extra:`Separate values with a comma or a space.`,disabled:!0,initialValue:[`8080`,`8443`],children:(0,A.jsx)(w,{tokenSeparators:[`,`,` `],placeholder:`8080`})})},V=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{}`,...N.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<string[] | undefined>(["8080", "8443"]);
    return (
      <>
        <TagsInput {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...P.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <TagsInput {...args} aria-label={\`Ports (\${status})\`} status={status} />
      )}
    />
  ),
}`,...F.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...F.parameters?.docs?.description}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...I.parameters?.docs?.source},description:{story:`On its own, disabled.`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Ports" extra="Separate values with a comma or a space.">
      <TagsInput tokenSeparators={[",", " "]} placeholder="8080" />
    </FormItemDemo>
  ),
}`,...L.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Ports"
      extra="Separate values with a comma or a space."
      initialValue={["8080", "8443"]}
    >
      <TagsInput tokenSeparators={[",", " "]} placeholder="8080" />
    </FormItemDemo>
  ),
}`,...R.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Ports"
      extra="Separate values with a comma or a space."
      validateTrigger="onBlur"
    >
      <TagsInput tokenSeparators={[",", " "]} placeholder="8080" />
    </FormItemDemo>
  ),
}`,...z.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Ports"
      extra="Separate values with a comma or a space."
      disabled
      initialValue={["8080", "8443"]}
    >
      <TagsInput tokenSeparators={[",", " "]} placeholder="8080" />
    </FormItemDemo>
  ),
}`,...B.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...B.parameters?.docs?.description}}}})))()}H();export{P as Controlled,N as Default,I as Disabled,B as FormDisabled,L as InFormItem,R as InFormItemWithValue,F as Statuses,z as ValidateOnBlur,V as __namedExportsOrder,M as default};