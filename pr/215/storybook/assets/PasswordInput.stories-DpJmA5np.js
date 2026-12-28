import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,D as n,E as r,_ as i,ci as a,g as ee,li as o,si as s}from"./iframe-BM9fJ3ip.js";import{n as c,t as l}from"./Text-Fa2qQpYL.js";import{n as u,t as te}from"./IconButton-DBCNUXaL.js";import{n as d,t as f}from"./HStack-BinTQ-9t.js";import{n as p,t as m}from"./VStack-_i5eDPib.js";import{n as ne,t as h}from"./useUicTranslator-TCS_YHjt.js";import{a as g,t as _}from"./helpers-oGvAn_gT.js";import{a as re,i as ie,n as ae,o as v,r as y,s as b}from"./formControl-BIajRfiN.js";import{n as x,t as oe}from"./TextInput-BzH7Ink7.js";import{i as S,n as C,r as w,t as T}from"./InputGroupText-BeNW7xXV.js";import{i as E,n as D,r as O,t as k}from"./formControlStories-BDmMaPSZ.js";var A,j;function M(){return(M=e((()=>{n(),A={name:`eye`,size:24,node:[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`,key:`1nclc0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`,key:`1v7zrd`}]]},A.node,j=r(A)})))()}function N({value:e,defaultValue:t,onChange:n,status:r,disabled:i,isRevealed:a,defaultIsRevealed:o=!1,onRevealedChange:s,showPasswordLabel:c,hidePasswordLabel:l,containerClassName:u,controlClassName:d,...f}){let p=ne(),{required:m,field:h,width:g}=ie({component:`PasswordInput`,caller:f,status:r,disabled:i,ariaRequired:f[`aria-required`],ariaLabel:f[`aria-label`],sizing:`TextInput`,width:f.width}),[_,v]=re(e,t,n,``),y=h.isDisabled??!1,[b,x]=(0,P.useState)(o&&!y),[S,C]=(0,P.useState)(y);S!==y&&(C(y),y&&x(!1));let w=a!==void 0,T=!y&&(w?a:b),E=(0,P.useRef)(null),D=(0,P.useRef)({isRevealed:T,controlled:w,onRevealedChange:s,mergedValue:_}),O=(0,P.useRef)(T),k=f.ref,A=(0,P.useCallback)(e=>{E.current=e;let t=typeof k==`function`?k(e):void 0;return k&&typeof k==`object`&&(k.current=e),()=>{E.current=null,typeof t==`function`?t():typeof k==`function`?k(null):k&&(k.current=null)}},[k]),M=(0,P.useRef)(null);(0,P.useLayoutEffect)(()=>{let e=E.current;if(M.current?.node===e||(M.current?.stop(),M.current=null,!e))return;e.removeAttribute(`value`);let t=new MutationObserver(()=>{e.hasAttribute(`value`)&&e.removeAttribute(`value`)});t.observe(e,{attributes:!0,attributeFilter:[`value`]}),M.current={node:e,stop:()=>t.disconnect()}}),(0,P.useEffect)(()=>()=>{M.current?.stop(),M.current=null},[]),(0,P.useEffect)(()=>{y&&O.current&&D.current.onRevealedChange?.(!1)},[y]),(0,P.useEffect)(()=>{O.current=T,D.current={isRevealed:T,controlled:w,onRevealedChange:s,mergedValue:_}}),(0,P.useEffect)(()=>{let e=()=>{let e=D.current;e.isRevealed&&(e.controlled||x(!1),e.onRevealedChange?.(!1))},t=t=>{let n=E.current?.form;n&&t.target===n&&e()},n=new Set,r=e=>{let t=E.current;if(!t?.form||e.target!==t.form)return;let r=setTimeout(()=>{n.delete(r);let e=String(D.current.mergedValue??``);t.value!==e&&(t.value=e)},0);n.add(r)},i=t=>{t.persisted&&e()};return document.addEventListener(`submit`,t,!0),document.addEventListener(`reset`,r,!0),window.addEventListener(`pageshow`,i),()=>{document.removeEventListener(`submit`,t,!0),document.removeEventListener(`reset`,r,!0),n.forEach(clearTimeout),window.removeEventListener(`pageshow`,i)}},[]);let N=()=>{let e=!T;w||x(e),s?.(e)},I=e=>{e.key===`Enter`&&e.stopPropagation()},L=T?l??p(`uic.PasswordInput.hidePassword`):c??p(`uic.PasswordInput.showPassword`),R={...f,...h,ref:A,statusVariant:`detached`,width:typeof g==`string`&&g.includes(`%`)?`100%`:g,value:_,onChange:v,type:T?`text`:`password`,hasSpellCheck:!1,hasAutoCorrect:!1,autoCapitalize:`none`,containerClassName:u,controlClassName:[`uic-password-input__control`,d].filter(Boolean).join(` `)};return(0,F.jsxs)(`div`,{className:`uic-password-input`,style:g===void 0?void 0:{width:g},children:[(0,F.jsx)(ae,{required:m,children:(0,F.jsx)(oe,{...R})}),(0,F.jsx)(te,{className:`uic-password-input__toggle`,variant:`ghost`,size:`sm`,icon:T?(0,F.jsx)(ee,{size:`1em`,"aria-hidden":!0}):(0,F.jsx)(j,{size:`1em`,"aria-hidden":!0}),label:L,isDisabled:y,onMouseDown:e=>e.preventDefault(),onKeyDown:I,onKeyUp:I,onKeyPress:I,onClick:N})]})}var P,F;function I(){return(I=e((()=>{u(),x(),M(),i(),P=s(),y(),h(),F=t()})))()}var L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q,$;function se(){return(se=e((()=>{a(),L=s(),S(),C(),d(),p(),c(),b(),I(),E(),_(),R=t(),o(),{fn:z}=__STORYBOOK_MODULE_TEST__,B={title:`Form Controls/PasswordInput`,component:N,args:{"aria-label":`Password`,autoComplete:`current-password`,onChange:z(),onRevealedChange:z()},argTypes:{status:{control:`inline-radio`,options:[``,`warning`,`error`]}},decorators:[g(400)],parameters:{docs:{description:{component:"A password field with a show/hide toggle inside its trailing edge. On its\nown it is named by `aria-label`; inside a `Form.Item` the item owns the\nlabel, the help text and the message, as for ui-common's TextInput."}}}},V={args:{defaultValue:`correct horse`}},H={args:{defaultValue:`correct horse`,defaultIsRevealed:!0}},U={args:{defaultValue:`a-very-long-passphrase-that-does-not-fit-the-field`,defaultIsRevealed:!0}},W={render:function(e){let[t,n]=(0,L.useState)(!1);return(0,R.jsxs)(R.Fragment,{children:[(0,R.jsx)(N,{...e,defaultValue:`correct horse`,isRevealed:t,onRevealedChange:n}),(0,R.jsx)(O,{label:`isRevealed`,value:t})]})}},G={render:e=>(0,R.jsx)(D,{render:t=>(0,R.jsx)(N,{...e,"aria-label":`Password (${t})`,defaultValue:`correct horse`,status:t})})},K={args:{defaultValue:`correct horse`,defaultIsRevealed:!0,disabled:!0}},q={render:()=>(0,R.jsx)(k,{label:`Password`,children:(0,R.jsx)(N,{autoComplete:`current-password`})})},J={render:()=>(0,R.jsx)(k,{label:`Password`,disabled:!0,initialValue:`correct horse`,children:(0,R.jsx)(N,{autoComplete:`current-password`})})},Y={render:()=>(0,R.jsx)(v,{layout:`vertical`,children:(0,R.jsx)(m,{gap:2,align:`stretch`,children:[`success`,`warning`,`error`,`validating`].map(e=>(0,R.jsx)(v.Item,{label:`Password (${e})`,hasFeedback:!0,validateStatus:e,children:(0,R.jsx)(N,{autoComplete:`current-password`,defaultValue:`a-very-long-passphrase-that-does-not-fit-the-field`,defaultIsRevealed:!0})},e))})})},X={render:e=>(0,R.jsx)(m,{gap:2,align:`stretch`,children:[`sm`,`md`,`lg`].map(t=>(0,R.jsx)(N,{...e,"aria-label":`Password (${t})`,size:t,defaultValue:`correct horse`},t))})},Z={render:e=>(0,R.jsxs)(f,{gap:2,style:{width:240},children:[(0,R.jsx)(l,{children:`Password`}),(0,R.jsx)(N,{...e,defaultValue:`correct horse`})]})},Q={render:e=>(0,R.jsxs)(w,{label:`Password`,isLabelHidden:!0,children:[(0,R.jsx)(T,{children:`Key`}),(0,R.jsx)(N,{...e,defaultValue:`correct horse`})]})},$=[`Default`,`Revealed`,`LongPassword`,`ControlledReveal`,`Statuses`,`Disabled`,`InFormItem`,`FormDisabled`,`WithFeedback`,`Sizes`,`InFlexRow`,`InInputGroup`],V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: "correct horse" },
}`,...V.parameters?.docs?.source},description:{story:`Masked, uncontrolled: the toggle shows and hides what is typed.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: "correct horse", defaultIsRevealed: true },
}`,...H.parameters?.docs?.source},description:{story:"Shown from the start, `defaultIsRevealed`.",...H.parameters?.docs?.description}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: {
    defaultValue: "a-very-long-passphrase-that-does-not-fit-the-field",
    defaultIsRevealed: true,
  },
}`,...U.parameters?.docs?.source},description:{story:`A long password stops short of the toggle instead of running under it.`,...U.parameters?.docs?.description}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [isRevealed, setIsRevealed] = useState(false);
    return (
      <>
        <PasswordInput
          {...args}
          defaultValue="correct horse"
          isRevealed={isRevealed}
          onRevealedChange={setIsRevealed}
        />
        <ValueReadout label="isRevealed" value={isRevealed} />
      </>
    );
  },
}`,...W.parameters?.docs?.source},description:{story:"The reveal state held by the caller, through `isRevealed` and `onRevealedChange`.",...W.parameters?.docs?.description}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <StatusesDemo
      render={(status) => (
        <PasswordInput
          {...args}
          aria-label={\`Password (\${status})\`}
          defaultValue="correct horse"
          status={status}
        />
      )}
    />
  ),
}`,...G.parameters?.docs?.source},description:{story:"A border status, antd's `status`: no message.",...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { defaultValue: "correct horse", defaultIsRevealed: true, disabled: true },
}`,...K.parameters?.docs?.source},description:{story:`Disabled: masked, with the toggle disabled too.`,...K.parameters?.docs?.description}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Password">
      <PasswordInput autoComplete="current-password" />
    </FormItemDemo>
  ),
}`,...q.parameters?.docs?.source},description:{story:"Inside a `Form.Item`: the item's label names the field, and a required rule\nshows its one message when the form is submitted empty.",...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: () => (
    <FormItemDemo label="Password" disabled initialValue="correct horse">
      <PasswordInput autoComplete="current-password" />
    </FormItemDemo>
  ),
}`,...J.parameters?.docs?.source},description:{story:"Inside a disabled form: `<Form disabled>` disables the field and masks it.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  render: () => (
    <Form layout="vertical">
      <VStack gap={2} align="stretch">
        {(["success", "warning", "error", "validating"] as const).map((status) => (
          <Form.Item
            key={status}
            label={\`Password (\${status})\`}
            hasFeedback
            validateStatus={status}
          >
            <PasswordInput
              autoComplete="current-password"
              defaultValue="a-very-long-passphrase-that-does-not-fit-the-field"
              defaultIsRevealed
            />
          </Form.Item>
        ))}
      </VStack>
    </Form>
  ),
}`,...Y.parameters?.docs?.source},description:{story:"With `hasFeedback`: the item's status icon sits just before the toggle, and\nthe text stops short of both.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <VStack gap={2} align="stretch">
      {(["sm", "md", "lg"] as const).map((size) => (
        <PasswordInput
          key={size}
          {...args}
          aria-label={\`Password (\${size})\`}
          size={size}
          defaultValue="correct horse"
        />
      ))}
    </VStack>
  ),
}`,...X.parameters?.docs?.source},description:{story:`The three sizes: the toggle stays inside the border of the small field.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <HStack gap={2} style={{ width: 240 }}>
      <Text>Password</Text>
      <PasswordInput {...args} defaultValue="correct horse" />
    </HStack>
  ),
}`,...Z.parameters?.docs?.source},description:{story:`In a flex row the field shrinks with the row instead of overflowing it.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  render: (args) => (
    <InputGroup label="Password" isLabelHidden>
      <InputGroupText>Key</InputGroupText>
      <PasswordInput {...args} defaultValue="correct horse" />
    </InputGroup>
  ),
}`,...Q.parameters?.docs?.source},description:{story:`As a member of an Astryx InputGroup, after an addon.`,...Q.parameters?.docs?.description}}}})))()}se();export{W as ControlledReveal,V as Default,K as Disabled,J as FormDisabled,Z as InFlexRow,q as InFormItem,Q as InInputGroup,U as LongPassword,H as Revealed,X as Sizes,G as Statuses,Y as WithFeedback,$ as __namedExportsOrder,B as default};