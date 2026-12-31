import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,D as n,E as r,ci as i,li as a,si as o,v as s,y as c}from"./iframe-DH-mLpbA.js";import{n as l,t as u}from"./trash-CDiwO1CJ.js";import{n as d,t as f}from"./Text-BodLAQ9j.js";import{r as ee,t as te}from"./Button-DI11bUe9.js";import{n as p,t as ne}from"./IconButton-C6-1lFc4.js";import{n as re,t as m}from"./useUicTranslator-TqTHfrwJ.js";import{n as h,t as ie}from"./AlertModal-aTbEKaww.js";import{a as g,n as _,t as v}from"./helpers-553R6I5Q.js";import{n as y,t as ae}from"./Tooltip-BWr8l-x3.js";import{n as oe,t as se}from"./Link-3Hh3JLn2.js";import{n as ce,t as le}from"./DropdownMenu-B1jECqWl.js";import{n as ue,t as de}from"./ConfirmPopover-fKq65ULo.js";var b,fe;function pe(){return(pe=e((()=>{n(),b={name:`ban`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`10`,key:`1mglay`}],[`path`,{d:`M4.929 4.929 19.07 19.071`,key:`196cmz`}]]},b.node,fe=r(b)})))()}var x,me;function S(){return(S=e((()=>{n(),x={name:`ellipsis-vertical`,size:24,node:[[`circle`,{cx:`12`,cy:`12`,r:`1`,key:`41hilf`}],[`circle`,{cx:`12`,cy:`5`,r:`1`,key:`gxeob9`}],[`circle`,{cx:`12`,cy:`19`,r:`1`,key:`lyex9k`}]],aliases:[`more-vertical`]},x.node,me=r(x)})))()}var C,w;function T(){return(T=e((()=>{n(),C={name:`folder`,size:24,node:[[`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`,key:`1kt360`}]]},C.node,w=r(C)})))()}var E,D;function O(){return(O=e((()=>{n(),E={name:`pencil`,size:24,node:[[`path`,{d:`M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z`,key:`1a8usu`}],[`path`,{d:`m15 5 4 4`,key:`1mk7zo`}]]},E.node,D=r(E)})))()}var k,A;function j(){return(j=e((()=>{n(),k={name:`share-2`,size:24,node:[[`circle`,{cx:`18`,cy:`5`,r:`3`,key:`gq8acd`}],[`circle`,{cx:`6`,cy:`12`,r:`3`,key:`w7nqdw`}],[`circle`,{cx:`18`,cy:`19`,r:`3`,key:`1xt0gg`}],[`line`,{x1:`8.59`,x2:`15.42`,y1:`13.51`,y2:`17.49`,key:`47mynk`}],[`line`,{x1:`15.41`,x2:`8.59`,y1:`6.51`,y2:`10.49`,key:`1n3mei`}]]},k.node,A=r(k)})))()}function he({count:e,available:t,buttonWidth:n,gap:r,minVisible:i,hasMenuOnly:a,isLastIconOnly:o}){if(e<=0)return 0;let s=e=>e*n+Math.max(0,e-1)*r,c=n+r,l=a?t-c:t;if(l>0&&s(e)<=l)return e;let u=a?l:l-c,d=0;for(;d<e&&s(d+1)<=u;)d++;return d=Math.min(e,Math.max(d,i)),!a&&o&&e-d===1?e:d}function M({children:e,icon:t,actions:n,actionsVisibility:r=`always`,minNameWidth:i=40,minVisibleActions:a=0,moreLabel:o,className:s,actionsClassName:c,...l}){let u=re(),d=(0,N.useRef)(null),f=(0,N.useRef)(null),ee=(0,N.useRef)(null),p=(0,N.useRef)(null),m=(0,N.useRef)(ge),h=(n??[]).filter(e=>!!e),g=h.filter(e=>!e.isMenuOnly),_=h.filter(e=>e.isMenuOnly),v=g.length,y=_.length>0,oe=!!g[v-1]?.icon,[se,ce]=(0,N.useState)(v),ue=g.slice(0,se),b=g.slice(se),[fe,pe]=(0,N.useTransition)(),[x,S]=(0,N.useState)(null),[C,w]=(0,N.useState)(null),T=x&&h.find(e=>e.key===x.key);x&&!T?.confirm&&S(null),(0,N.useLayoutEffect)(()=>{let e=d.current;if(!e||v===0)return;let t=e=>{let t=p.current?.querySelector(`.uic-name-action-cell__icon-button`);m.current=t?.getBoundingClientRect().width||m.current;let n=f.current?F(getComputedStyle(f.current).columnGap):0,r=p.current?F(getComputedStyle(p.current).columnGap):0;ce(he({count:v,available:e-(ee.current?.clientWidth??0)-n-i,buttonWidth:m.current,gap:r,minVisible:a,hasMenuOnly:y,isLastIconOnly:oe}))};t(e.clientWidth);let n=0,r=new ResizeObserver(r=>{cancelAnimationFrame(n),n=requestAnimationFrame(()=>t(r[0]?.contentRect.width??e.clientWidth))});return r.observe(e),()=>{r.disconnect(),cancelAnimationFrame(n)}},[v,y,oe,i,a]);let E=e=>S(t=>t?.key===e?null:t),D=async e=>{queueMicrotask(()=>w(e.key));try{e.onClick?.(),await e.clickAction?.()}finally{w(t=>t===e.key?null:t)}},O=e=>e.confirm?.actionVariant??(e.tone===`danger`?`destructive`:`primary`),k=e=>{let{confirm:t,tone:n=`default`}=e,r=x?.key===e.key&&x.from===`button`,i=!!t&&(!e.isDisabled||r),a={label:e.label,tooltip:e.isDisabled&&e.disabledMessage||e.label,variant:`ghost`,size:`sm`,isDisabled:e.isDisabled,isLoading:e.isLoading,className:I(e.isDisabled?`uic-name-action-cell__button--disabled`:n!=="default"&&`uic-name-action-cell__button--${n}`,!!e.icon&&`uic-name-action-cell__icon-button`),"data-testid":e[`data-testid`],...i?void 0:{onClick:e.onClick&&(()=>e.onClick?.()),clickAction:e.clickAction&&(()=>e.clickAction?.())}},o=e.icon?(0,P.jsx)(ne,{...a,icon:e.icon},e.key):(0,P.jsx)(te,{...a},e.key);return i?(0,P.jsx)(de,{label:e.label,title:t.title,description:t.description,actionLabel:t.actionLabel,actionVariant:O(e),isActionDisabled:t.isActionDisabled||e.isDisabled,cancelLabel:t.cancelLabel,onCancel:()=>t.onCancel?.(),onAction:()=>D(e),isOpen:r,onOpenChange:t=>t?S({key:e.key,from:`button`}):E(e.key),children:o},e.key):o},A=e=>({id:e.key,label:e.isDisabled&&e.disabledMessage?(0,P.jsx)(ae,{content:e.disabledMessage,placement:`end`,children:(0,P.jsx)(`span`,{children:e.label})}):e.label,variant:e.tone===`danger`?`destructive`:`default`,icon:e.icon?(0,P.jsx)(`span`,{className:I(`uic-name-action-cell__menu-icon`,e.tone===`info`&&`uic-name-action-cell__menu-icon--info`),children:e.icon}):void 0,isDisabled:e.isDisabled,onClick:()=>{e.confirm?S({key:e.key,from:`menu`}):(e.onClick?.(),e.clickAction&&pe(async()=>{await e.clickAction?.()}))}}),j=[...b.map(A),...b.length>0&&y?[{type:`divider`}]:[],..._.map(A)],M=o??u(`uic.NameActionCell.more`),L=T?.confirm&&(x?.from===`menu`||!ue.includes(T))?{...T,confirm:T.confirm}:null;return(0,P.jsxs)(`div`,{...l,ref:d,className:I(`uic-name-action-cell`,r===`hover`&&`uic-name-action-cell--reveal`,s),children:[(0,P.jsxs)(`div`,{ref:f,className:`uic-name-action-cell__name`,children:[t?(0,P.jsx)(`span`,{ref:ee,className:`uic-name-action-cell__icon`,children:t}):null,e]}),h.length>0?(0,P.jsxs)(`div`,{ref:p,className:I(`uic-name-action-cell__actions`,c),children:[ue.map(k),j.length>0?(0,P.jsx)(le,{items:j,hasChevron:!1,button:{variant:`ghost`,size:`sm`,isIconOnly:!0,icon:(0,P.jsx)(me,{size:`1em`}),label:M,tooltip:M,isLoading:fe,className:`uic-name-action-cell__icon-button`}}):null]}):null,L?(0,P.jsx)(`span`,{className:`uic-name-action-cell__modal`,onClick:e=>e.stopPropagation(),children:(0,P.jsx)(ie,{isOpen:!0,onOpenChange:e=>{e||(L.confirm.onCancel?.(),E(L.key))},title:L.confirm.title,description:L.confirm.description??``,actionLabel:L.confirm.actionLabel??u(`uic.common.confirm`),actionVariant:O(L),isActionDisabled:L.confirm.isActionDisabled||L.isDisabled,isActionLoading:C===L.key,cancelLabel:L.confirm.cancelLabel,onAction:async()=>{try{await D(L),E(L.key)}catch(e){Promise.reject(e)}}})}):null]})}var N,P,ge,F,I;function L(){return(L=e((()=>{N=o(),ee(),ce(),p(),S(),m(),h(),ue(),y(),P=t(),ge=28,F=e=>Number.parseFloat(e)||0,I=(...e)=>e.filter(Boolean).join(` `),M.displayName=`NameActionCell`})))()}var R,_e,z,ve,B,V,ye,be,H,xe,U,W,G,K,q,J,Y,X,Z,Q,$,Se;function Ce(){return(Ce=e((()=>{i(),pe(),c(),T(),O(),j(),l(),oe(),d(),v(),L(),R=t(),a(),{expect:_e,fn:z,waitFor:ve}=__STORYBOOK_MODULE_TEST__,B={key:`edit`,label:`Edit`,icon:(0,R.jsx)(D,{size:`1em`}),onClick:z()},V={key:`share`,label:`Share`,icon:(0,R.jsx)(A,{size:`1em`}),onClick:z()},ye={key:`duplicate`,label:`Duplicate`,icon:(0,R.jsx)(s,{size:`1em`}),onClick:z()},be={key:`deactivate`,label:`Deactivate`,icon:(0,R.jsx)(fe,{size:`1em`}),tone:`danger`,confirm:{title:`Deactivate this project?`,description:`It can be activated again later.`,actionLabel:`Deactivate`},clickAction:z(()=>new Promise(e=>setTimeout(e,1500)))},H={key:`delete`,label:`Delete`,icon:(0,R.jsx)(u,{size:`1em`}),tone:`danger`,onClick:z()},xe={title:`Components/NameActionCell`,component:M,args:{children:(0,R.jsx)(f,{maxLines:1,children:`Quarterly report`}),actions:[B,V,ye,H]},argTypes:{children:{control:!1},icon:{control:!1},actions:{control:!1},actionsVisibility:{control:`inline-radio`,options:[`always`,`hover`]}},parameters:{docs:{source:{type:`code`}}},decorators:[g(360)]},U={},W={args:{icon:(0,R.jsx)(w,{size:`1em`}),children:(0,R.jsx)(se,{href:`#report`,maxLines:1,children:`Quarterly report`})}},G={args:{actionsVisibility:`hover`}},K={args:{actions:[B,{...V,tone:`info`},H]}},q={args:{children:(0,R.jsx)(f,{maxLines:1,children:`Quarterly report for the whole organization`})},decorators:[g(144)]},J={args:{actions:[{...B,tone:`info`},{...V,isDisabled:!0,disabledMessage:`Only the owner can share`},H,{...ye,isMenuOnly:!0}]},parameters:_(`240px`),decorators:[g(72)],play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`More actions`}))}},Y={args:{actions:[B,V,{...H,isMenuOnly:!0}]}},X={args:{actions:[B,{...V,isDisabled:!0,disabledMessage:`Only the owner can share`}]}},Z={args:{actions:[B,be]},parameters:_(`240px`),play:async({canvas:e,userEvent:t})=>{await t.click(e.getByRole(`button`,{name:`Deactivate`}))}},Q={args:{actions:[B,{...be,isMenuOnly:!0}]},parameters:_(`320px`),play:async({canvas:e,userEvent:t})=>{e.getByRole(`button`,{name:`More actions`}).focus(),await t.keyboard(`{Enter}`),await ve(()=>_e(e.getByRole(`menuitem`,{name:`Deactivate`})).toHaveFocus()),await t.keyboard(`{Enter}`)}},$={args:{actions:[{...B,onClick:void 0,clickAction:z(()=>new Promise(e=>setTimeout(e,1500)))},H]}},Se=[`Default`,`WithIconAndLink`,`RevealOnHover`,`Tones`,`Folded`,`FoldedMenuOpen`,`MenuOnlyAction`,`DisabledAction`,`Confirm`,`ConfirmFromMenu`,`PendingAction`],U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: {
    icon: <Folder size="1em" />,
    children: (
      <Link href="#report" maxLines={1}>
        Quarterly report
      </Link>
    ),
  },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { actionsVisibility: "hover" },
}`,...G.parameters?.docs?.source},description:{story:`The actions take their width at rest, and show on hover or keyboard focus.`,...G.parameters?.docs?.description}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: { actions: [edit, { ...share, tone: "info" }, remove] },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    children: <Text maxLines={1}>Quarterly report for the whole organization</Text>,
  },
  decorators: [withMaxWidth(144)],
}`,...q.parameters?.docs?.source},description:{story:`Two buttons fit beside the name; the rest are in the menu.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [
      { ...edit, tone: "info" },
      { ...share, isDisabled: true, disabledMessage: "Only the owner can share" },
      remove,
      { ...duplicate, isMenuOnly: true },
    ],
  },
  parameters: overlayDocs("240px"),
  decorators: [withMaxWidth(72)],
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "More actions" }));
  },
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: { actions: [edit, share, { ...remove, isMenuOnly: true }] },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [
      edit,
      { ...share, isDisabled: true, disabledMessage: "Only the owner can share" },
    ],
  },
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: { actions: [edit, deactivate] },
  parameters: overlayDocs("240px"),
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Deactivate" }));
  },
}`,...Z.parameters?.docs?.source},description:{story:"For an action that can be undone. One that cannot opens a `DeleteConfirmModal`.",...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: { actions: [edit, { ...deactivate, isMenuOnly: true }] },
  parameters: overlayDocs("320px"),
  play: async ({ canvas, userEvent }) => {
    // By keyboard: the menu ignores a click this soon after the one that opened it.
    canvas.getByRole("button", { name: "More actions" }).focus();
    await userEvent.keyboard("{Enter}");
    await waitFor(() =>
      expect(canvas.getByRole("menuitem", { name: "Deactivate" })).toHaveFocus(),
    );
    await userEvent.keyboard("{Enter}");
  },
}`,...Q.parameters?.docs?.source},description:{story:`The same question, asked from the menu.`,...Q.parameters?.docs?.description}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
  args: {
    actions: [
      {
        ...edit,
        onClick: undefined,
        clickAction: fn(
          () => new Promise<void>((resolve) => setTimeout(resolve, 1500)),
        ),
      },
      remove,
    ],
  },
}`,...$.parameters?.docs?.source},description:{story:"`clickAction` keeps the button pending until its promise settles.",...$.parameters?.docs?.description}}}})))()}Ce();export{Z as Confirm,Q as ConfirmFromMenu,U as Default,X as DisabledAction,q as Folded,J as FoldedMenuOpen,Y as MenuOnlyAction,$ as PendingAction,G as RevealOnHover,K as Tones,W as WithIconAndLink,Se as __namedExportsOrder,xe as default};