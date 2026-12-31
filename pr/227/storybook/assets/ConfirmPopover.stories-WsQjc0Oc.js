import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r}from"./iframe-DH-mLpbA.js";import{n as i,t as a}from"./Icon-ZCgR1SAO.js";import{r as o,t as s}from"./Button-DI11bUe9.js";import{n as c,t as l}from"./helpers-553R6I5Q.js";import{n as u,t as d}from"./ConfirmPopover-fKq65ULo.js";var f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{n(),o(),i(),u(),l(),f=t(),r(),{fn:p}=__STORYBOOK_MODULE_TEST__,m={title:`Components/ConfirmPopover`,component:d,args:{title:`Deactivate this key?`,description:`It can be restored later.`,actionLabel:`Deactivate`,onAction:p(),onCancel:p(),onOpenChange:p(),children:(0,f.jsx)(s,{label:`Deactivate`})},argTypes:{children:{control:!1},icon:{control:!1},actionVariant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`destructive`]}},parameters:c(`240px`)},h={},g={args:{actionVariant:`destructive`}},_={args:{icon:(0,f.jsx)(a,{icon:`warning`,size:`sm`})}},v={args:{title:`Reset the form?`,description:void 0,actionLabel:`Reset`,children:(0,f.jsx)(s,{label:`Reset`,variant:`secondary`})}},y={args:{onAction:p(()=>new Promise(e=>setTimeout(e,1500)))}},b={args:{isActionDisabled:!0}},x=[`Default`,`Destructive`,`WithIcon`,`TitleOnly`,`PendingAction`,`ActionDisabled`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { actionVariant: "destructive" },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { icon: <Icon icon="warning" size="sm" /> },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Reset the form?",
    description: undefined,
    actionLabel: "Reset",
    children: <Button label="Reset" variant="secondary" />,
  },
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    onAction: fn(() => new Promise<void>((resolve) => setTimeout(resolve, 1500))),
  },
}`,...y.parameters?.docs?.source},description:{story:`A returned promise keeps the popover open, and the button pending, until it settles.`,...y.parameters?.docs?.description}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: { isActionDisabled: true },
}`,...b.parameters?.docs?.source}}}})))()}S();export{b as ActionDisabled,h as Default,g as Destructive,y as PendingAction,v as TitleOnly,_ as WithIcon,x as __namedExportsOrder,m as default};