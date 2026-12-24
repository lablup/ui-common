import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t,mi as n,pi as r}from"./iframe-BR3D-ynJ.js";import{r as i,t as a}from"./Button-Bi_4ayGK.js";import{n as o,t as s}from"./Popover-oM_ST-nG.js";import{c,u as l}from"./context-C8-OpTKD.js";import{i as u,n as d,t as f}from"./helpers-D-Hf3fHY.js";import{o as p,s as m}from"./formControl-C3bibYUd.js";import{n as h,t as g}from"./TextInput-BZhSsLC-.js";function _({content:e,...t}){return(0,v.jsx)(s,{...t,content:(0,v.jsx)(c,{children:e})})}var v;function y(){return(y=e((()=>{o(),l(),v=t()})))()}var b,x,S,C,w,T;function E(){return(E=e((()=>{r(),i(),m(),h(),y(),f(),b=t(),n(),{fn:x}=__STORYBOOK_MODULE_TEST__,S={title:`Components/Popover`,component:_,args:{label:`Filter`,isOpen:!0,onOpenChange:x(),content:(0,b.jsx)(g,{"aria-label":`Search users`,placeholder:`Search users`}),children:(0,b.jsx)(a,{label:`Filter`})},argTypes:{content:{control:!1},children:{control:!1}},parameters:d(`320px`),render:function(e){let[t,n]=u(e.isOpen,t=>e.onOpenChange?.(t));return(0,b.jsx)(_,{...e,isOpen:t,onOpenChange:n})},parameters:{docs:{description:{component:"Astryx's Popover with one difference: its content is not part of the\n`Form.Item` it opens from. In `InFormItem`, submit the form empty: the item\nshows its error, and the search field inside the popover stays clean."}}}},C={},w={render:function(e){let[t,n]=u(e.isOpen,t=>e.onOpenChange?.(t));return(0,b.jsxs)(p,{layout:`vertical`,style:{maxWidth:400},children:[(0,b.jsx)(p.Item,{label:`Owner`,name:`owner`,rules:[{required:!0,message:`Pick an owner.`}],children:(0,b.jsx)(_,{...e,isOpen:t,onOpenChange:n})}),(0,b.jsx)(a,{type:`submit`,variant:`primary`,label:`Submit`})]})}},T=[`Default`,`InFormItem`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isOpen, setOpen] = useOpenState(args.isOpen, (next) =>
      args.onOpenChange?.(next),
    );
    return (
      <Form layout="vertical" style={{ maxWidth: 400 }}>
        <Form.Item
          label="Owner"
          name="owner"
          rules={[{ required: true, message: "Pick an owner." }]}
        >
          <Popover {...args} isOpen={isOpen} onOpenChange={setOpen} />
        </Form.Item>
        <Button type="submit" variant="primary" label="Submit" />
      </Form>
    );
  },
}`,...w.parameters?.docs?.source}}}})))()}E();export{C as Default,w as InFormItem,T as __namedExportsOrder,S as default};