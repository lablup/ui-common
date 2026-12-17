import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-BM9fJ3ip.js";import{n as a,t as o}from"./Tokenizer-BNs-mxrw.js";import{a as s,t as c}from"./helpers-oGvAn_gT.js";import{t as l}from"./createStaticSource-DB3pNe-J.js";import{i as u,n as d,r as f,t as p}from"./formControlStories-BDmMaPSZ.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{n(),m=i(),a(),u(),c(),h=t(),r(),{fn:g}=__STORYBOOK_MODULE_TEST__,_=[{id:`ada`,label:`Ada Lovelace`},{id:`alan`,label:`Alan Turing`}],v=l(_),y={title:`Form Controls/Tokenizer`,component:o,args:{"aria-label":`Members`,searchSource:v,placeholder:`Add people`,onChange:g()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[s(400)],parameters:{docs:{description:{component:"Tokenizer on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls)."}}}},b={},x={render:function(e){let[t,n]=(0,m.useState)([_[0]]);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(o,{...e,value:t,onChange:e=>n(e)}),(0,h.jsx)(f,{value:t})]})}},S={render:e=>(0,h.jsx)(d,{render:t=>(0,h.jsx)(o,{...e,"aria-label":`Members (${t})`,status:t})})},C={args:{disabled:!0}},w={render:()=>(0,h.jsx)(p,{label:`Members`,children:(0,h.jsx)(o,{searchSource:v,placeholder:`Add people`})})},T={render:()=>(0,h.jsx)(p,{label:`Members`,initialValue:[_[0]],children:(0,h.jsx)(o,{searchSource:v,placeholder:`Add people`})})},E={render:()=>(0,h.jsx)(p,{label:`Members`,validateTrigger:`onBlur`,children:(0,h.jsx)(o,{searchSource:v,placeholder:`Add people`})})},D={render:()=>(0,h.jsx)(p,{label:`Members`,disabled:!0,initialValue:[_[0]],children:(0,h.jsx)(o,{searchSource:v,placeholder:`Add people`})})},O=[`Default`,`Controlled`,`Statuses`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`ValidateOnBlur`,`FormDisabled`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...b.parameters?.docs?.description}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<SearchableItem[] | undefined>([PEOPLE[0]!]);
    return (
      <>
        <Tokenizer {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...x.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <Tokenizer {...args} aria-label={\`Members (\${status})\`} status={status} />
      )}
    />
  ),
}`,...S.parameters?.docs?.source},description:{story:"On its own with a border status, antd's `status`: no message.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...C.parameters?.docs?.source},description:{story:`On its own, disabled.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Members">
      <Tokenizer searchSource={source} placeholder="Add people" />
    </FormItemDemo>
  ),
}`,...w.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Members" initialValue={[PEOPLE[0]]}>
      <Tokenizer searchSource={source} placeholder="Add people" />
    </FormItemDemo>
  ),
}`,...T.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Members" validateTrigger="onBlur">
      <Tokenizer searchSource={source} placeholder="Add people" />
    </FormItemDemo>
  ),
}`,...E.parameters?.docs?.source},description:{story:'Inside a `Form.Item` that validates when focus leaves the control\n(`validateTrigger="onBlur"`), not while it is edited: empty the field,\nthen move focus away to see the message. `InFormItem` validates on change.',...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Members" disabled initialValue={[PEOPLE[0]]}>
      <Tokenizer searchSource={source} placeholder="Add people" />
    </FormItemDemo>
  ),
}`,...D.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...D.parameters?.docs?.description}}}})))()}k();export{x as Controlled,b as Default,C as Disabled,D as FormDisabled,w as InFormItem,T as InFormItemWithValue,S as Statuses,E as ValidateOnBlur,O as __namedExportsOrder,y as default};