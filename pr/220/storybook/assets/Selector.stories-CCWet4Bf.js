import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t,fi as n,mi as r,pi as i}from"./iframe-BR3D-ynJ.js";import{a,t as o}from"./helpers-D-Hf3fHY.js";import{n as s,t as c}from"./Selector-IC4Db4Gx.js";import{i as l,n as u,r as d,t as f}from"./formControlStories-8vkWq6Qd.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{i(),p=n(),s(),l(),o(),m=t(),r(),{fn:h}=__STORYBOOK_MODULE_TEST__,g=[{value:`north`,label:`North`},{value:`south`,label:`South`}],_={title:`Form Controls/Selector`,component:c,args:{"aria-label":`Region`,options:g,placeholder:`Select a region`,onChange:h()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[a(400)],parameters:{docs:{description:{component:"Selector on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},v={},y={render:function(e){let[t,n]=(0,p.useState)(`north`);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{...e,value:t,onChange:e=>n(e)}),(0,m.jsx)(d,{value:t})]})}},b={render:e=>(0,m.jsx)(u,{render:t=>(0,m.jsx)(c,{...e,"aria-label":`Region (${t})`,status:t})})},x={args:{options:[{value:`north`,label:`North`},{value:`south`,label:`South`,disabled:{reason:`No agent in this region has a GPU.`}},{value:`east`,label:`East`,disabled:!0}]}},S={decorators:[a(200)],args:{showTooltipOnEllipsis:!0,options:[{value:`north`,label:`North`},{value:`south`,label:`South`},{value:`ap-northeast-2`,label:`ap-northeast-2 (Seoul, South Korea)`}],defaultValue:`ap-northeast-2`}},C={args:{disabled:!0}},w={render:()=>(0,m.jsx)(f,{label:`Region`,children:(0,m.jsx)(c,{options:g,placeholder:`Select a region`})})},T={render:()=>(0,m.jsx)(f,{label:`Region`,initialValue:`north`,children:(0,m.jsx)(c,{options:g,placeholder:`Select a region`})})},E={render:()=>(0,m.jsx)(f,{label:`Region`,validateTrigger:`onBlur`,children:(0,m.jsx)(c,{options:g,placeholder:`Select a region`})})},D={render:()=>(0,m.jsx)(f,{label:`Region`,disabled:!0,initialValue:`north`,children:(0,m.jsx)(c,{options:g,placeholder:`Select a region`})})},O=[`Default`,`Controlled`,`Statuses`,`DisabledOptionReason`,`ShowTruncatedValueTooltip`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<string | undefined>("north");
    return (
      <>
        <Selector {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...y.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <Selector {...args} aria-label={\`Region (\${status})\`} status={status} />
      )}
    />
  ),
}`,...b.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    options: [
      { value: "north", label: "North" },
      {
        value: "south",
        label: "South",
        disabled: { reason: "No agent in this region has a GPU." },
      },
      { value: "east", label: "East", disabled: true },
    ],
  },
}`,...x.parameters?.docs?.source},description:{story:"An option's `disabled` takes `{ reason }`: the option is disabled and hovering\nits row says why. A bare `true` disables silently.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  decorators: [withMaxWidth(200)],
  args: {
    showTooltipOnEllipsis: true,
    options: [
      { value: "north", label: "North" },
      { value: "south", label: "South" },
      {
        value: "ap-northeast-2",
        label: "ap-northeast-2 (Seoul, South Korea)",
      },
    ],
    defaultValue: "ap-northeast-2",
  },
}`,...S.parameters?.docs?.source},description:{story:`\`showTooltipOnEllipsis\`: hover or focus the trigger to read the selected
option's whole label when the trigger cuts it short with an ellipsis. A label
that fits shows no tooltip, and neither does an empty or disabled control.`,...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...C.parameters?.docs?.source},description:{story:`On its own, disabled.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Region">
      <Selector options={OPTIONS} placeholder="Select a region" />
    </FormItemDemo>
  ),
}`,...w.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Region" initialValue={"north"}>
      <Selector options={OPTIONS} placeholder="Select a region" />
    </FormItemDemo>
  ),
}`,...T.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Region" validateTrigger="onBlur">
      <Selector options={OPTIONS} placeholder="Select a region" />
    </FormItemDemo>
  ),
}`,...E.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Region" disabled initialValue={"north"}>
      <Selector options={OPTIONS} placeholder="Select a region" />
    </FormItemDemo>
  ),
}`,...D.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...D.parameters?.docs?.description}}}})))()}k();export{y as Controlled,v as Default,C as Disabled,x as DisabledOptionReason,D as FormDisabled,w as InFormItem,T as InFormItemWithValue,S as ShowTruncatedValueTooltip,b as Statuses,E as ValidateOnBlur,O as __namedExportsOrder,_ as default};