import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-DHBHpm9P.js";import{a,t as o}from"./helpers-C69VAnq0.js";import{a as s,i as c,n as l,r as u}from"./formControl-DUo8fOJQ.js";import{i as d,r as f,t as p}from"./formControlStories-B2ZfAjXa.js";import{n as m,t as h}from"./Switch-BNDadDXP.js";function g({value:e,checked:t,defaultValue:n,defaultChecked:r,onChange:i,status:a,disabled:o,children:u,...d}){let{required:f,field:p,width:m}=c({component:`Switch`,caller:d,status:a,disabled:o,ariaRequired:d[`aria-required`],ariaLabel:d[`aria-label`],sizing:`Switch`,width:d.width}),[g,v]=s(t??e,r??n,i,!1),y={...d,...p,width:m,label:u??(typeof d[`aria-label`]==`string`?d[`aria-label`]:``),isLabelHidden:u===void 0,"aria-label":void 0,value:g,onChange:v};return(0,_.jsx)(l,{required:f,children:(0,_.jsx)(h,{...y})})}var _;function v(){return(v=e((()=>{m(),u(),_=t()})))()}var y,b,x,S,C,w,T,E,D,O,k,A;function j(){return(j=e((()=>{n(),y=i(),v(),d(),o(),b=t(),r(),{fn:x}=__STORYBOOK_MODULE_TEST__,S=[{validator:(e,t)=>t?Promise.resolve():Promise.reject(Error(`Turn this on to continue.`))}],C={title:`Form Controls/Switch`,component:g,args:{children:`Email me when a session ends`,onChange:x()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]},children:{control:!1}},decorators:[a(400)],parameters:{docs:{description:{component:"Switch on its own and inside `Form.Item`. On its own it is named by\nits text and, without `checked`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls).\n\nIt draws no border for `status`, as antd's checkbox, radio and switch draw\nnone: an error shows as the item's message, and as `aria-invalid`."}}}},w={},T={render:function(e){let[t,n]=(0,y.useState)(!0);return(0,b.jsxs)(b.Fragment,{children:[(0,b.jsx)(g,{...e,checked:t,onChange:e=>n(e)}),(0,b.jsx)(f,{value:t})]})}},E={args:{disabled:!0}},D={render:()=>(0,b.jsx)(p,{label:`Notifications`,valuePropName:`checked`,rules:S,required:!0,children:(0,b.jsx)(g,{children:`Email me when a session ends`})})},O={render:()=>(0,b.jsx)(p,{label:`Notifications`,valuePropName:`checked`,rules:S,required:!0,initialValue:!0,children:(0,b.jsx)(g,{children:`Email me when a session ends`})})},k={render:()=>(0,b.jsx)(p,{label:`Notifications`,valuePropName:`checked`,rules:S,required:!0,disabled:!0,initialValue:!0,children:(0,b.jsx)(g,{children:`Email me when a session ends`})})},A=[`Default`,`Controlled`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`FormDisabled`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{}`,...w.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `checked`, so it keeps what the user enters.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<boolean | undefined>(true);
    return (
      <>
        <Switch {...args} checked={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...T.parameters?.docs?.source},description:{story:"On its own and controlled, through `checked` and `onChange`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...E.parameters?.docs?.source},description:{story:`On its own, disabled.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Notifications"
      valuePropName="checked"
      rules={MUST_BE_ON}
      required
    >
      <Switch>Email me when a session ends</Switch>
    </FormItemDemo>
  ),
}`,...D.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a rule that\nneeds it on shows its one message when the form is submitted with it off.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Notifications"
      valuePropName="checked"
      rules={MUST_BE_ON}
      required
      initialValue={true}
    >
      <Switch>Email me when a session ends</Switch>
    </FormItemDemo>
  ),
}`,...O.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo
      label="Notifications"
      valuePropName="checked"
      rules={MUST_BE_ON}
      required
      disabled
      initialValue={true}
    >
      <Switch>Email me when a session ends</Switch>
    </FormItemDemo>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...k.parameters?.docs?.description}}}})))()}j();export{T as Controlled,w as Default,E as Disabled,k as FormDisabled,D as InFormItem,O as InFormItemWithValue,A as __namedExportsOrder,C as default};