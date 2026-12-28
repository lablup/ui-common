import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-DHBHpm9P.js";import{a,t as o}from"./helpers-C69VAnq0.js";import{a as s,i as c,n as l,r as u}from"./formControl-DUo8fOJQ.js";import{n as d,t as f}from"./NumberInput-BfPR6YkZ.js";import{i as p,n as m,r as h,t as g}from"./formControlStories-B2ZfAjXa.js";function _(e){if(e==null||e===``)return null;let t=Number(e);return Number.isNaN(t)?null:t}function v({value:e,defaultValue:t,onChange:n,hasClear:r=!0,status:i,disabled:a,...o}){let{required:u,field:d,width:p}=c({component:`NumberInput`,caller:o,status:i,disabled:a,ariaRequired:o[`aria-required`],ariaLabel:o[`aria-label`],sizing:`NumberInput`,width:o.width}),[m,h]=s(e,t,n,void 0),g=_(m),v=e=>{let t=e.target.value.trim()===``?NaN:Number(e.target.value);if(o.isIntegerOnly&&Number.isFinite(t)&&!Number.isInteger(t)){let e=Math.round(t);o.min!=null&&e<o.min&&(e=Math.ceil(o.min)),o.max!=null&&e>o.max&&(e=Math.floor(o.max)),e!==g&&h(e)}o.onBlur?.(e)},b={...o,...d,statusVariant:`detached`,width:p,hasClear:r,value:g,onChange:h,onBlur:v};return(0,y.jsx)(l,{required:u,children:(0,y.jsx)(f,{...b})})}var y;function b(){return(b=e((()=>{d(),u(),y=t()})))()}var x,S,C,w,T,E,D,O,k,A,j,M,N;function P(){return(P=e((()=>{n(),x=i(),b(),p(),o(),S=t(),r(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Form Controls/NumberInput`,component:v,args:{"aria-label":`GPU count`,min:1,max:64,onChange:C()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[a(400)],parameters:{docs:{description:{component:"NumberInput on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},T={},E={render:function(e){let[t,n]=(0,x.useState)(4);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(v,{...e,value:t,onChange:e=>n(e)}),(0,S.jsx)(h,{value:t})]})}},D={render:e=>(0,S.jsx)(m,{render:t=>(0,S.jsx)(v,{...e,"aria-label":`GPU count (${t})`,status:t})})},O={args:{disabled:!0}},k={render:()=>(0,S.jsx)(g,{label:`GPU count`,children:(0,S.jsx)(v,{min:1,max:64})})},A={render:()=>(0,S.jsx)(g,{label:`GPU count`,initialValue:4,children:(0,S.jsx)(v,{min:1,max:64})})},j={render:()=>(0,S.jsx)(g,{label:`GPU count`,validateTrigger:`onBlur`,children:(0,S.jsx)(v,{min:1,max:64})})},M={render:()=>(0,S.jsx)(g,{label:`GPU count`,disabled:!0,initialValue:4,children:(0,S.jsx)(v,{min:1,max:64})})},N=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<number | string | null | undefined>(4);
    return (
      <>
        <NumberInput {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <NumberInput {...args} aria-label={\`GPU count (\${status})\`} status={status} />
      )}
    />
  ),
}`,...D.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...O.parameters?.docs?.source},description:{story:`On its own, disabled.`,...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count">
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" initialValue={4}>
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" validateTrigger="onBlur">
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...j.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" disabled initialValue={4}>
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...M.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...M.parameters?.docs?.description}}}})))()}P();export{E as Controlled,T as Default,O as Disabled,M as FormDisabled,k as InFormItem,A as InFormItemWithValue,D as Statuses,j as ValidateOnBlur,N as __namedExportsOrder,w as default};