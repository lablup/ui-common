import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-TV42CoU4.js";import{a,t as o}from"./helpers-DMOJabNq.js";import{a as s,i as c,n as l,r as u}from"./formControl-BDaZbv9H.js";import{i as d,n as f,r as p,t as m}from"./formControlStories-Bx9nuz8B.js";import{n as h,t as g}from"./FileInput-CSOa177J.js";function _({value:e,defaultValue:t,onChange:n,status:r,disabled:i,...a}){let{required:o,field:u,width:d}=c({component:`FileInput`,caller:a,status:r,disabled:i,ariaRequired:a[`aria-required`],ariaLabel:a[`aria-label`],namesItself:!0,sizing:a.mode===`dropzone`?`FileInputDropzone`:`FileInput`,width:a.width}),[f,p]=s(e,t,n,null),m={...a,...u,width:d,statusVariant:`detached`,value:f,onChange:p};return(0,v.jsx)(l,{required:o,children:(0,v.jsx)(g,{...m})})}var v;function y(){return(y=e((()=>{h(),u(),v=t()})))()}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),b=i(),y(),d(),o(),x=t(),r(),{fn:S}=__STORYBOOK_MODULE_TEST__,C={title:`Form Controls/FileInput`,component:_,args:{"aria-label":`Model file`,onChange:S()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[a(400)],parameters:{docs:{description:{component:"FileInput on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},w={},T={render:function(e){let[t,n]=(0,b.useState)(null);return(0,x.jsxs)(x.Fragment,{children:[(0,x.jsx)(_,{...e,value:t,onChange:e=>n(e)}),(0,x.jsx)(p,{value:t})]})}},E={render:e=>(0,x.jsx)(f,{render:t=>(0,x.jsx)(_,{...e,"aria-label":`Model file (${t})`,status:t})})},D={args:{disabled:!0}},O={render:()=>(0,x.jsx)(m,{label:`Model file`,children:(0,x.jsx)(_,{})})},k={render:()=>(0,x.jsx)(m,{label:`Model file`,validateTrigger:`onBlur`,children:(0,x.jsx)(_,{})})},A={render:()=>(0,x.jsx)(m,{label:`Model file`,disabled:!0,children:(0,x.jsx)(_,{})})},j=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`ValidateOnBlur`,`FormDisabled`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<File | File[] | null>(null);
    return (
      <>
        <FileInput {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...T.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <FileInput {...args} aria-label={\`Model file (\${status})\`} status={status} />
      )}
    />
  ),
}`,...E.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...D.parameters?.docs?.source},description:{story:`On its own, disabled.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Model file">
      <FileInput />
    </FormItemDemo>
  ),
}`,...O.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Model file" validateTrigger="onBlur">
      <FileInput />
    </FormItemDemo>
  ),
}`,...k.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Model file" disabled>
      <FileInput />
    </FormItemDemo>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...A.parameters?.docs?.description}}}})))()}M();export{T as Controlled,w as Default,D as Disabled,A as FormDisabled,O as InFormItem,E as Statuses,k as ValidateOnBlur,j as __namedExportsOrder,C as default};