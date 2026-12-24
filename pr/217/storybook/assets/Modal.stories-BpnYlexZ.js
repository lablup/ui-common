import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-CyCW1Gb3.js";import{n as a,t as o}from"./Text-DrG4y919.js";import{r as s,t as c}from"./Button-X0mhqxNQ.js";import{i as l,n as u,r as d,t as f}from"./Modal-DGmJR6SV.js";import{i as p,n as m,t as h}from"./helpers-Dd3tuSUP.js";var g,_,v,y,b,x,S,C,w,T,E,D,O,k;function A(){return(A=e((()=>{n(),g=i(),s(),a(),u(),l(),h(),_=t(),r(),{fn:v}=__STORYBOOK_MODULE_TEST__,y={title:`Components/Modal`,component:f,subcomponents:{ModalHeader:d},args:{isOpen:!0,onOpenChange:v(),title:`Rename folder`,onAction:v(),actionLabel:`Rename`,children:(0,_.jsx)(o,{children:`The new name applies to every member of the project.`})},argTypes:{children:{control:!1},footer:{control:!1},variant:{control:`inline-radio`,options:[`standard`,`fullscreen`]},purpose:{control:`inline-radio`,options:[`info`,`form`,`required`]},actionVariant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`destructive`]}},parameters:m(`400px`),render:function(e){let[t,n]=p(e.isOpen,e.onOpenChange);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{label:`Open modal`,onClick:()=>n(!0)}),(0,_.jsx)(f,{...e,isOpen:t,onOpenChange:n})]})}},b={},x={args:{subtitle:`Folder names must be unique within the project.`}},S={args:{isLoading:!0,isActionDisabled:!0}},C={args:{isActionLoading:!0}},w={args:{title:`About this folder`,onAction:void 0,actionLabel:void 0,children:(0,_.jsx)(o,{children:`Created three days ago. 1.2 GB in 48 files.`})}},T={args:{onAction:void 0,actionLabel:void 0,footer:(0,_.jsx)(o,{color:`secondary`,children:`Changes save automatically.`})}},E={args:{title:void 0,onAction:void 0,actionLabel:void 0,children:(0,_.jsx)(`div`,{style:{padding:24},children:(0,_.jsx)(o,{children:`Everything inside is the caller's own layout.`})})}},D={render:function(e){let[t,n]=p(e.isOpen,e.onOpenChange);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{label:`Open modal`,onClick:()=>n(!0)}),(0,_.jsxs)(f,{isOpen:t,onOpenChange:n,children:[(0,_.jsx)(d,{title:`Folder details`,subtitle:`Read only`,onOpenChange:n}),(0,_.jsx)(`div`,{style:{padding:24},children:(0,_.jsx)(o,{children:`Created three days ago. 1.2 GB in 48 files.`})})]})]})}},O={render:function(e){let[t,n]=(0,g.useState)(!1),[r,i]=p(e.isOpen,e.onOpenChange);return(0,_.jsxs)(_.Fragment,{children:[(0,_.jsx)(c,{label:`Open modal`,onClick:()=>i(!0)}),(0,_.jsxs)(f,{isOpen:r,onOpenChange:i,title:`Project settings`,footer:null,children:[(0,_.jsx)(c,{label:`Open nested modal`,onClick:()=>n(!0)}),(0,_.jsx)(f,{isOpen:t,onOpenChange:n,title:`Confirm change`,actionLabel:`Apply`,onAction:()=>n(!1),children:(0,_.jsx)(o,{children:`Apply the new settings to every folder?`})})]})]})}},k=[`Default`,`WithSubtitle`,`Loading`,`ActionLoading`,`WithoutFooter`,`CustomFooter`,`Bare`,`Header`,`Nested`],b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: { subtitle: "Folder names must be unique within the project." },
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: { isLoading: true, isActionDisabled: true },
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: { isActionLoading: true },
}`,...C.parameters?.docs?.source},description:{story:`While the action is pending, Cancel is disabled and nothing closes the modal.`,...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    title: "About this folder",
    onAction: undefined,
    actionLabel: undefined,
    children: <Text>Created three days ago. 1.2 GB in 48 files.</Text>,
  },
}`,...w.parameters?.docs?.source},description:{story:"Without `onAction` or `footer` there is no footer; closing is the header's job.",...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    onAction: undefined,
    actionLabel: undefined,
    footer: <Text color="secondary">Changes save automatically.</Text>,
  },
}`,...T.parameters?.docs?.source}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    onAction: undefined,
    actionLabel: undefined,
    children: (
      <div style={{ padding: 24 }}>
        <Text>Everything inside is the caller&apos;s own layout.</Text>
      </div>
    ),
  },
}`,...E.parameters?.docs?.source},description:{story:"Without `title`, `onAction` or `footer`, `children` is the whole surface.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isOpen, setOpen] = useOpenState(args.isOpen, args.onOpenChange);
    return (
      <>
        <Button label="Open modal" onClick={() => setOpen(true)} />
        <Modal isOpen={isOpen} onOpenChange={setOpen}>
          <ModalHeader
            title="Folder details"
            subtitle="Read only"
            onOpenChange={setOpen}
          />
          <div style={{ padding: 24 }}>
            <Text>Created three days ago. 1.2 GB in 48 files.</Text>
          </div>
        </Modal>
      </>
    );
  },
}`,...D.parameters?.docs?.source},description:{story:"`ModalHeader` builds a header by hand, for a surface without the generated one.",...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isInnerOpen, setIsInnerOpen] = useState(false);
    const [isOpen, setOpen] = useOpenState(args.isOpen, args.onOpenChange);
    return (
      <>
        <Button label="Open modal" onClick={() => setOpen(true)} />
        <Modal
          isOpen={isOpen}
          onOpenChange={setOpen}
          title="Project settings"
          footer={null}
        >
          <Button label="Open nested modal" onClick={() => setIsInnerOpen(true)} />
          <Modal
            isOpen={isInnerOpen}
            onOpenChange={setIsInnerOpen}
            title="Confirm change"
            actionLabel="Apply"
            onAction={() => setIsInnerOpen(false)}
          >
            <Text>Apply the new settings to every folder?</Text>
          </Modal>
        </Modal>
      </>
    );
  },
}`,...O.parameters?.docs?.source},description:{story:`A modal opened from inside another paints above it and takes Escape.`,...O.parameters?.docs?.description}}}})))()}A();export{C as ActionLoading,E as Bare,T as CustomFooter,b as Default,D as Header,S as Loading,O as Nested,x as WithSubtitle,w as WithoutFooter,k as __namedExportsOrder,y as default};