import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-CyCW1Gb3.js";import{a,t as o}from"./helpers-Dd3tuSUP.js";import{i as s,n as c,r as l,t as u}from"./formControlStories-D8PlZIg0.js";import{n as d,t as f}from"./TextInput-6cJQdfxg.js";var p,m,h,g,_,v,y,b,x,S,C,w,T;function E(){return(E=e((()=>{n(),p=i(),d(),s(),o(),m=t(),r(),{fn:h}=__STORYBOOK_MODULE_TEST__,g={title:`Form Controls/TextInput`,component:f,args:{"aria-label":`Project name`,placeholder:`my-project`,onChange:h()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[a(400)],parameters:{docs:{description:{component:"TextInput on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},_={},v={render:function(e){let[t,n]=(0,p.useState)(`my-project`);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(f,{...e,value:t,onChange:e=>n(e)}),(0,m.jsx)(l,{value:t})]})}},y={render:e=>(0,m.jsx)(c,{render:t=>(0,m.jsx)(f,{...e,"aria-label":`Project name (${t})`,status:t})})},b={args:{disabled:!0}},x={render:()=>(0,m.jsx)(u,{label:`Project name`,children:(0,m.jsx)(f,{placeholder:`my-project`})})},S={render:()=>(0,m.jsx)(u,{label:`Project name`,initialValue:`my-project`,children:(0,m.jsx)(f,{placeholder:`my-project`})})},C={render:()=>(0,m.jsx)(u,{label:`Project name`,validateTrigger:`onBlur`,children:(0,m.jsx)(f,{placeholder:`my-project`})})},w={render:()=>(0,m.jsx)(u,{label:`Project name`,disabled:!0,initialValue:`my-project`,children:(0,m.jsx)(f,{placeholder:`my-project`})})},T=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{}`,..._.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",..._.parameters?.docs?.description}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<string | undefined>("my-project");
    return (
      <>
        <TextInput {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...v.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <TextInput {...args} aria-label={\`Project name (\${status})\`} status={status} />
      )}
    />
  ),
}`,...y.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...b.parameters?.docs?.source},description:{story:`On its own, disabled.`,...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Project name">
      <TextInput placeholder="my-project" />
    </FormItemDemo>
  ),
}`,...x.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Project name" initialValue={"my-project"}>
      <TextInput placeholder="my-project" />
    </FormItemDemo>
  ),
}`,...S.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Project name" validateTrigger="onBlur">
      <TextInput placeholder="my-project" />
    </FormItemDemo>
  ),
}`,...C.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Project name" disabled initialValue={"my-project"}>
      <TextInput placeholder="my-project" />
    </FormItemDemo>
  ),
}`,...w.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...w.parameters?.docs?.description}}}})))()}E();export{v as Controlled,_ as Default,b as Disabled,w as FormDisabled,x as InFormItem,S as InFormItemWithValue,y as Statuses,C as ValidateOnBlur,T as __namedExportsOrder,g as default};