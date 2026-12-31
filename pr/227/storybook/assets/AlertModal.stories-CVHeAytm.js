import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r}from"./iframe-CSEUc9Yb.js";import{r as i,t as a}from"./Button-CXTj_AqZ.js";import{n as o,t as s}from"./AlertModal-DrpReEl4.js";import{i as c,n as l,t as u}from"./helpers-Ca2jcM_H.js";var d,f,p,m,h,g,_,v,y;function b(){return(b=e((()=>{n(),i(),o(),u(),d=t(),r(),{fn:f}=__STORYBOOK_MODULE_TEST__,p={title:`Components/AlertModal`,component:s,args:{isOpen:!0,onOpenChange:f(),title:`Delete this session?`,description:`The session and its unsaved work will be lost.`,actionLabel:`Delete`,onAction:f()},argTypes:{actionVariant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`destructive`]}},parameters:l(`360px`),render:function(e){let[t,n]=c(e.isOpen,e.onOpenChange);return(0,d.jsxs)(d.Fragment,{children:[(0,d.jsx)(a,{label:`Open alert`,onClick:()=>n(!0)}),(0,d.jsx)(s,{...e,isOpen:t,onOpenChange:n})]})}},m={},h={args:{title:`Restart the service?`,description:`Running requests finish first. This takes about a minute.`,actionLabel:`Restart`,actionVariant:`primary`}},g={args:{isActionLoading:!0,isCancelDisabled:!0}},_={args:{isActionDisabled:!0}},v={args:{cancelLabel:`Keep session`}},y=[`Default`,`NonDestructive`,`ActionLoading`,`ActionDisabled`,`CustomCancelLabel`],m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    title: "Restart the service?",
    description: "Running requests finish first. This takes about a minute.",
    actionLabel: "Restart",
    actionVariant: "primary",
  },
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: { isActionLoading: true, isCancelDisabled: true },
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: { isActionDisabled: true },
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: { cancelLabel: "Keep session" },
}`,...v.parameters?.docs?.source}}}})))()}b();export{_ as ActionDisabled,g as ActionLoading,v as CustomCancelLabel,m as Default,h as NonDestructive,y as __namedExportsOrder,p as default};