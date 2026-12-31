import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Ur as t,di as n,fi as r,ui as i}from"./iframe-DtZOk7qU.js";import{a,t as o}from"./helpers-BYqmX_gY.js";import{a as s,i as c,n as l,r as u}from"./formControl-VNd0fbPX.js";import{n as d,t as f}from"./NumberInput-3bTmEi4E.js";import{i as p,n as m,r as h,t as g}from"./formControlStories-CkQ9S71T.js";function _(e){if(e==null||e===``)return null;let t=Number(e);return Number.isNaN(t)?null:t}function v({value:e,defaultValue:t,onChange:n,hasClear:r=!0,status:i,disabled:a,...o}){let{required:u,field:d,width:p}=c({component:`NumberInput`,caller:o,status:i,disabled:a,ariaRequired:o[`aria-required`],ariaLabel:o[`aria-label`],sizing:`NumberInput`,width:o.width}),[m,h]=s(e,t,n,void 0),g=_(m),[v,x]=(0,y.useTransition)(),[S,C]=(0,y.useOptimistic)(g),[w,T]=(0,y.useState)(!1);(0,y.useLayoutEffect)(()=>{w&&T(!1)},[w]);let E=e=>{if(o.onEntryErrorChange?.(e),e?.kind!==`fractional`||e.value===void 0)return;let t=o.min==null?-1/0:Math.ceil(o.min),n=o.max==null?1/0:Math.floor(o.max);if(t>n)return;let r=Math.min(Math.max(Math.round(e.value),t),n);if(T(!0),r===S)return;h(r);let{changeAction:i}=o;i&&x(async()=>{C(r),await i(r)})},D={...o,...d,statusVariant:`detached`,width:p,hasClear:r,value:w?S===null?0:null:S,onChange:h,onEntryErrorChange:E,isLoading:o.isLoading||v};return(0,b.jsx)(l,{required:u,children:(0,b.jsx)(f,{...D})})}var y,b;function x(){return(x=e((()=>{y=i(),d(),u(),b=t()})))()}var S,C,w,T,E,D,O,k,A,j,M,N,P;function F(){return(F=e((()=>{n(),S=i(),x(),p(),o(),C=t(),r(),{fn:w}=__STORYBOOK_MODULE_TEST__,T={title:`Form Controls/NumberInput`,component:v,args:{"aria-label":`GPU count`,min:1,max:64,onChange:w()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[a(400)],parameters:{docs:{description:{component:"NumberInput on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},E={},D={render:function(e){let[t,n]=(0,S.useState)(4);return(0,C.jsxs)(C.Fragment,{children:[(0,C.jsx)(v,{...e,value:t,onChange:e=>n(e)}),(0,C.jsx)(h,{value:t})]})}},O={render:e=>(0,C.jsx)(m,{render:t=>(0,C.jsx)(v,{...e,"aria-label":`GPU count (${t})`,status:t})})},k={args:{disabled:!0}},A={render:()=>(0,C.jsx)(g,{label:`GPU count`,children:(0,C.jsx)(v,{min:1,max:64})})},j={render:()=>(0,C.jsx)(g,{label:`GPU count`,initialValue:4,children:(0,C.jsx)(v,{min:1,max:64})})},M={render:()=>(0,C.jsx)(g,{label:`GPU count`,validateTrigger:`onBlur`,children:(0,C.jsx)(v,{min:1,max:64})})},N={render:()=>(0,C.jsx)(g,{label:`GPU count`,disabled:!0,initialValue:4,children:(0,C.jsx)(v,{min:1,max:64})})},P=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<number | string | null | undefined>(4);
    return (
      <>
        <NumberInput {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...D.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <NumberInput {...args} aria-label={\`GPU count (\${status})\`} status={status} />
      )}
    />
  ),
}`,...O.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...k.parameters?.docs?.source},description:{story:`On its own, disabled.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count">
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" initialValue={4}>
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...j.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" validateTrigger="onBlur">
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...M.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="GPU count" disabled initialValue={4}>
      <NumberInput min={1} max={64} />
    </FormItemDemo>
  ),
}`,...N.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...N.parameters?.docs?.description}}}})))()}F();export{D as Controlled,E as Default,k as Disabled,N as FormDisabled,A as InFormItem,j as InFormItemWithValue,O as Statuses,M as ValidateOnBlur,P as __namedExportsOrder,T as default};