import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./react-DlPsW1c0.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Text-C_Tx9_FE.js";import{n as a,t as o}from"./Button-xBDSvipc.js";import{i as s,n as c,r as l,t as u}from"./Modal-a8vVTByY.js";import{i as d,n as f,t as p}from"./helpers-lClMJovx.js";var m,h,g,_,v,y,b,x,S,C,w,T,E,D,O;function k(){return(k=e((()=>{m=t(),a(),r(),c(),s(),p(),h=n(),{fn:g}=__STORYBOOK_MODULE_TEST__,_={title:`Components/Modal`,component:u,subcomponents:{ModalHeader:l},args:{isOpen:!0,onOpenChange:g(),title:`Rename folder`,onAction:g(),actionLabel:`Rename`,children:(0,h.jsx)(i,{children:`The new name applies to every member of the project.`})},argTypes:{children:{control:!1},footer:{control:!1},variant:{control:`inline-radio`,options:[`standard`,`fullscreen`]},purpose:{control:`inline-radio`,options:[`info`,`form`,`required`]},actionVariant:{control:`select`,options:[`primary`,`secondary`,`ghost`,`destructive`]}},parameters:f(`400px`),render:function(e){let[t,n]=d(e.isOpen,e.onOpenChange);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(o,{label:`Open modal`,onClick:()=>n(!0)}),(0,h.jsx)(u,{...e,isOpen:t,onOpenChange:n})]})}},v={},y={args:{subtitle:`Folder names must be unique within the project.`}},b={args:{isLoading:!0,isActionDisabled:!0}},x={args:{isActionLoading:!0}},S={args:{isActionLoading:!0,isClosableWhilePending:!0}},C={args:{title:`About this folder`,onAction:void 0,actionLabel:void 0,children:(0,h.jsx)(i,{children:`Created three days ago. 1.2 GB in 48 files.`})}},w={args:{onAction:void 0,actionLabel:void 0,footer:(0,h.jsx)(i,{color:`secondary`,children:`Changes save automatically.`})}},T={args:{title:void 0,onAction:void 0,actionLabel:void 0,children:(0,h.jsx)(`div`,{style:{padding:24},children:(0,h.jsx)(i,{children:`Everything inside is the caller's own layout.`})})}},E={render:function(e){let[t,n]=d(e.isOpen,e.onOpenChange);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(o,{label:`Open modal`,onClick:()=>n(!0)}),(0,h.jsxs)(u,{isOpen:t,onOpenChange:n,children:[(0,h.jsx)(l,{title:`Folder details`,subtitle:`Read only`,onOpenChange:n}),(0,h.jsx)(`div`,{style:{padding:24},children:(0,h.jsx)(i,{children:`Created three days ago. 1.2 GB in 48 files.`})})]})]})}},D={render:function(e){let[t,n]=(0,m.useState)(!1),[r,a]=d(e.isOpen,e.onOpenChange);return(0,h.jsxs)(h.Fragment,{children:[(0,h.jsx)(o,{label:`Open modal`,onClick:()=>a(!0)}),(0,h.jsxs)(u,{isOpen:r,onOpenChange:a,title:`Project settings`,footer:null,children:[(0,h.jsx)(o,{label:`Open nested modal`,onClick:()=>n(!0)}),(0,h.jsx)(u,{isOpen:t,onOpenChange:n,title:`Confirm change`,actionLabel:`Apply`,onAction:()=>n(!1),children:(0,h.jsx)(i,{children:`Apply the new settings to every folder?`})})]})]})}},O=[`Default`,`WithSubtitle`,`Loading`,`ActionLoading`,`ActionLoadingClosable`,`WithoutFooter`,`CustomFooter`,`Bare`,`Header`,`Nested`],v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    subtitle: "Folder names must be unique within the project."
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    isLoading: true,
    isActionDisabled: true
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    isActionLoading: true
  }
}`,...x.parameters?.docs?.source},description:{story:`While the action is pending, Cancel and the close button are disabled and nothing closes the modal.`,...x.parameters?.docs?.description}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    isActionLoading: true,
    isClosableWhilePending: true
  }
}`,...S.parameters?.docs?.source},description:{story:"`isClosableWhilePending` keeps every close path working during a pending action.",...S.parameters?.docs?.description}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  args: {
    title: "About this folder",
    onAction: undefined,
    actionLabel: undefined,
    children: <Text>Created three days ago. 1.2 GB in 48 files.</Text>
  }
}`,...C.parameters?.docs?.source},description:{story:"Without `onAction` or `footer` there is no footer; closing is the header's job.",...C.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    onAction: undefined,
    actionLabel: undefined,
    footer: <Text color="secondary">Changes save automatically.</Text>
  }
}`,...w.parameters?.docs?.source}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    title: undefined,
    onAction: undefined,
    actionLabel: undefined,
    children: <div style={{
      padding: 24
    }}>
        <Text>Everything inside is the caller&apos;s own layout.</Text>
      </div>
  }
}`,...T.parameters?.docs?.source},description:{story:"Without `title`, `onAction` or `footer`, `children` is the whole surface.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isOpen, setOpen] = useOpenState(args.isOpen, args.onOpenChange);
    return <>
        <Button label="Open modal" onClick={() => setOpen(true)} />
        <Modal isOpen={isOpen} onOpenChange={setOpen}>
          <ModalHeader title="Folder details" subtitle="Read only" onOpenChange={setOpen} />
          <div style={{
          padding: 24
        }}>
            <Text>Created three days ago. 1.2 GB in 48 files.</Text>
          </div>
        </Modal>
      </>;
  }
}`,...E.parameters?.docs?.source},description:{story:"`ModalHeader` builds a header by hand, for a surface without the generated one.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isInnerOpen, setIsInnerOpen] = useState(false);
    const [isOpen, setOpen] = useOpenState(args.isOpen, args.onOpenChange);
    return <>
        <Button label="Open modal" onClick={() => setOpen(true)} />
        <Modal isOpen={isOpen} onOpenChange={setOpen} title="Project settings" footer={null}>
          <Button label="Open nested modal" onClick={() => setIsInnerOpen(true)} />
          <Modal isOpen={isInnerOpen} onOpenChange={setIsInnerOpen} title="Confirm change" actionLabel="Apply" onAction={() => setIsInnerOpen(false)}>
            <Text>Apply the new settings to every folder?</Text>
          </Modal>
        </Modal>
      </>;
  }
}`,...D.parameters?.docs?.source},description:{story:`A modal opened from inside another paints above it and takes Escape.`,...D.parameters?.docs?.description}}}})))()}k();export{x as ActionLoading,S as ActionLoadingClosable,T as Bare,w as CustomFooter,v as Default,E as Header,b as Loading,D as Nested,y as WithSubtitle,C as WithoutFooter,O as __namedExportsOrder,_ as default};