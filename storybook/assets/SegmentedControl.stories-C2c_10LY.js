import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-TV42CoU4.js";import{i as a,n as o,r as s,t as c}from"./SegmentedControlItem-CHXna-R4.js";import{a as l,t as u}from"./helpers-DMOJabNq.js";import{a as d,i as f,n as p,r as m}from"./formControl-BDaZbv9H.js";import{i as h,r as g,t as _}from"./formControlStories-Bx9nuz8B.js";function v({value:e,defaultValue:t,onChange:n,status:r,disabled:i,...a}){let{required:o,field:c}=f({component:`SegmentedControl`,caller:a,status:r,disabled:i,ariaRequired:a[`aria-required`],ariaLabel:a[`aria-label`],namesItself:!0}),[l,u]=d(e,t,n,``);return(0,y.jsx)(p,{required:o,children:(0,y.jsx)(s,{...a,label:c.label,isDisabled:c.isDisabled,"aria-invalid":a[`aria-invalid`]??(c.status?.type===`error`||void 0),value:l??``,onChange:u})})}var y;function b(){return(b=e((()=>{a(),m(),y=t()})))()}var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),x=i(),b(),o(),h(),u(),S=t(),r(),{fn:C}=__STORYBOOK_MODULE_TEST__,w={title:`Form Controls/SegmentedControl`,component:v,args:{"aria-label":`View`,children:(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(c,{value:`grid`,label:`Grid`}),(0,S.jsx)(c,{value:`list`,label:`List`}),(0,S.jsx)(c,{value:`table`,label:`Table`})]}),onChange:C()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]},children:{control:!1}},decorators:[l(400)],parameters:{docs:{description:{component:"SegmentedControl on its own and inside `Form.Item`. On its own it is named by\n`aria-label` and, without `value`, keeps its own state, as antd's\ncontrols do. Inside an item, the item owns the label, the help text and the\nmessage, and supplies the value (src/formControls).\n\nIt draws no border for `status`, as antd's checkbox, radio and switch draw\nnone: an error shows as the item's message, and as `aria-invalid`."}}}},T={},E={render:function(e){let[t,n]=(0,x.useState)(`list`);return(0,S.jsxs)(S.Fragment,{children:[(0,S.jsx)(v,{...e,value:t,onChange:e=>n(e)}),(0,S.jsx)(g,{value:t})]})}},D={args:{disabled:!0}},O={render:()=>(0,S.jsx)(_,{label:`View`,children:(0,S.jsxs)(v,{children:[(0,S.jsx)(c,{value:`grid`,label:`Grid`}),(0,S.jsx)(c,{value:`list`,label:`List`}),(0,S.jsx)(c,{value:`table`,label:`Table`})]})})},k={render:()=>(0,S.jsx)(_,{label:`View`,initialValue:`list`,children:(0,S.jsxs)(v,{children:[(0,S.jsx)(c,{value:`grid`,label:`Grid`}),(0,S.jsx)(c,{value:`list`,label:`List`}),(0,S.jsx)(c,{value:`table`,label:`Table`})]})})},A={render:()=>(0,S.jsx)(_,{label:`View`,disabled:!0,initialValue:`list`,children:(0,S.jsxs)(v,{children:[(0,S.jsx)(c,{value:`grid`,label:`Grid`}),(0,S.jsx)(c,{value:`list`,label:`List`}),(0,S.jsx)(c,{value:`table`,label:`Table`})]})})},j=[`Default`,`Controlled`,`Disabled`,`InFormItem`,`InFormItemWithValue`,`FormDisabled`],T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{}`,...T.parameters?.docs?.source},description:{story:"On its own and uncontrolled: no `value`, so it keeps what the user enters.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [value, setValue] = useState<string | undefined>("list");
    return (
      <>
        <SegmentedControl {...args} value={value} onChange={(next) => setValue(next)} />
        <ValueReadout value={value} />
      </>
    );
  },
}`,...E.parameters?.docs?.source},description:{story:"On its own and controlled, through `value` and `onChange`.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: { disabled: true },
}`,...D.parameters?.docs?.source},description:{story:`On its own, disabled.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="View">
      <SegmentedControl>
        <SegmentedControlItem value="grid" label="Grid" />
        <SegmentedControlItem value="list" label="List" />
        <SegmentedControlItem value="table" label="Table" />
      </SegmentedControl>
    </FormItemDemo>
  ),
}`,...O.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the control, and a required\nrule shows its one message when the form is submitted empty.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="View" initialValue={"list"}>
      <SegmentedControl>
        <SegmentedControlItem value="grid" label="Grid" />
        <SegmentedControlItem value="list" label="List" />
        <SegmentedControlItem value="table" label="Table" />
      </SegmentedControl>
    </FormItemDemo>
  ),
}`,...k.parameters?.docs?.source},description:{story:"Inside a `Form.Item`, starting from the form's `initialValues`. Reset puts\nthe value back.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="View" disabled initialValue={"list"}>
      <SegmentedControl>
        <SegmentedControlItem value="grid" label="Grid" />
        <SegmentedControlItem value="list" label="List" />
        <SegmentedControlItem value="table" label="Table" />
      </SegmentedControl>
    </FormItemDemo>
  ),
}`,...A.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the control.",...A.parameters?.docs?.description}}}})))()}M();export{E as Controlled,T as Default,D as Disabled,A as FormDisabled,O as InFormItem,k as InFormItemWithValue,j as __namedExportsOrder,w as default};