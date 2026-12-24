const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ProgressBarMarkTooltip-C37lNwr5.js","./rolldown-runtime-Dxh6kD9_.js","./iframe-CyCW1Gb3.js","./preload-helper-DT1md7C8.js","./iframe-CWeUqZZw.css","./Tooltip-DONfLREc.js","./useTooltip-DkfkUM3h.js","./useLayer-CVg1mRGY.js","./layerScopedContext-SKlPujR6.js","./gestureCounter-DjdzYICz.js","./keyboardHeight-BqHE631s.js","./roles-Oa4KicV9.js","./overlayPaddingReset.stylex-C1SEJ5df.js","./pressFeedback-Ct8ZOvUz.js","./useMergedRefs-C0CT1OPF.js","./mergeRefs-Cxz0JfX_.js","./useLayerDismissal-BbUb09Wg.js","./focusOutline.stylex-DukMuW35.js","./isRenderable-C9UVkHLw.js","./tooltipPresentInterest-XqdApnrp.js","./useClickableContainer-D87slGfa.js","./accessibleName-CcbqogBs.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,Ht as n,Vt as r,ci as i,it as a,li as o,si as s,st as c}from"./iframe-CyCW1Gb3.js";import{n as l,t as u}from"./preload-helper-DT1md7C8.js";import{n as d,t as f}from"./useLocale-XTo7ReBA.js";import{A as p,P as m}from"./useLayer-CVg1mRGY.js";import{n as h}from"./mergeProps-DQbGAvYt.js";import{c as g,t as _}from"./roles-Oa4KicV9.js";import{a as v,i as ee}from"./focusOutline.stylex-DukMuW35.js";import{n as y,t as b}from"./resolveMotion-DPdMj7Il.js";import{n as te,t as x}from"./Text-DrG4y919.js";import{r as S,t as C}from"./Button-X0mhqxNQ.js";import{n as ne,t as re}from"./VisuallyHidden-B_FUgytn.js";import{n as w,t as T}from"./HStack-CIDVbF51.js";import{n as E,t as D}from"./VStack-CEHx6kpB.js";import{n as O,t as k}from"./useUicTranslator-CU5cHTyt.js";import{i as ie,o as ae,t as oe}from"./modalStack-CI1NBokZ.js";import{n as se,r as ce,t as le}from"./helpers-Dd3tuSUP.js";import{n as ue,t as de}from"./Banner-DKVKpgeL.js";import{n as fe,r as pe}from"./numberParser-CmxAN2mC.js";import{n as me,t as he}from"./NotificationItem-B6yswiL2.js";var A;function j(){return(j=e((()=>{A={fillTrackMs:1e3,curves:{fill:[0,0,1,1]},reducedMotionPulseMs:2e3,reducedMotionPulseFloor:.84,progressView:{heightPt:4,minimumFillHeights:2,emptyFillAlpha:0}}})))()}function ge(e){let t=y(e,A,`reducedMotionPulseMs`),n=y(e,m.curves.move);return{"--_progress-bar-pulse":`${t}ms`,"--_progress-bar-pulse-curve":g(`curve`,n),"--_progress-bar-pulse-floor":String(A.reducedMotionPulseFloor)}}function M({value:e=0,max:t=100,label:r,isLabelHidden:i=!1,hasValueLabel:a=!1,formatValueLabel:o,variant:s=`accent`,isIndeterminate:l=!1,isDisabled:u=!1,marks:f,xstyle:p,className:m,style:g,"data-testid":_,ref:v,...y}){let b=(0,N.useId)(),te=Number.isFinite(e)?e:0,x=Number.isFinite(t)?t:0,S=Math.min(Math.max(0,te),x),C=x>0?S/x*100:0,ne=d(),w=o?o(S,x):fe(Math.round(C),ne),T=a&&!l,E=u?`disabled`:s,D=Object.hasOwn(L,E)?E:`accent`,O={"--_progress-bar-fill":`${C}%`},k=!l&&f?f.filter(e=>Number.isFinite(e.value)).map(e=>{let t=Math.min(Math.max(0,e.value),x),n=x>0?t/x*100:0;return{value:e.value,label:e.label,pct:n,isOnFill:C>0&&n<=C}}):[];return(0,P.jsxs)(`div`,{...y,ref:v,...h(c(`progress-bar`,{variant:s}),n(I.container,p),m,g),"data-testid":_,children:[!i||T?(0,P.jsxs)(`div`,{className:`x78zum5 x1qughib x1pha0wt`,children:[(0,P.jsx)(`span`,{id:b,...{0:{className:`xjm74w1 xw6l6zx x1e4wzip x1tgivj0`},2:{className:`xjm74w1 xw6l6zx x1e4wzip x1tgivj0 x10l6tqk x1i1rx1s xjm9jq1 x1717udv xkdpibf xb3r6kr xzpqnlu xuxw1ft xc342km`},1:{className:`xjm74w1 xw6l6zx x1e4wzip xnbbluu`},3:{className:`xjm74w1 xw6l6zx x1e4wzip x10l6tqk x1i1rx1s xjm9jq1 x1717udv xkdpibf xb3r6kr xzpqnlu xuxw1ft xc342km xnbbluu`}}[!!i<<1|!!u],children:r}),T&&(0,P.jsx)(`span`,{...{0:{className:`xjm74w1 xw6l6zx x1sodnla xv1l7n4`},1:{className:`xjm74w1 xw6l6zx x1sodnla xnbbluu`}}[!!u|0],children:w})]}):(0,P.jsx)(re,{id:b,children:r}),(0,P.jsxs)(`div`,{className:`x1n2onr6 xh8yej3`,children:[(0,P.jsx)(`div`,{role:`progressbar`,"aria-valuenow":l?void 0:S,"aria-valuemin":l?void 0:0,"aria-valuemax":l?void 0:x,"aria-labelledby":b,"aria-valuetext":l?void 0:w,...h(c(`progress-bar-track`),{0:{className:`xh8yej3 xdk7pt xwmxj5m xjspbzw xb3r6kr`},1:{className:`xh8yej3 xdk7pt xwmxj5m xjspbzw xb3r6kr xbyyjgo`}}[!!u|0]),children:l?(0,P.jsx)(`div`,{...h(c(`progress-bar-fill`,{variant:E}),n(I.indeterminateFill,L[D],u&&I.fillDisabled)),style:ge(null)}):(0,P.jsx)(`div`,{...h(c(`progress-bar-fill`,{variant:E}),n(I.fill,L[D],u&&I.fillDisabled)),style:O})}),k.map(e=>{let t=(0,P.jsx)(`span`,{role:`img`,"aria-label":e.label,tabIndex:0,...h(c(`progress-bar-mark`,{variant:E,placement:e.isOnFill?`fill`:`track`}),n(ee.focusVisible,I.mark,e.isOnFill?R[D]:u?z.trackDisabled:z.track)),style:{insetInlineStart:`${e.pct}%`}});return(0,P.jsx)(N.Suspense,{fallback:t,children:(0,P.jsx)(F,{content:e.label,children:t})},`${e.value}:${e.label}`)})]})]})}var N,P,F,I,L,R,z;function _e(){return(_e=e((()=>{N=s(),r(),v(),a(),ne(),_(),b(),f(),pe(),j(),p(),P=t(),l(),F=(0,N.lazy)(async()=>u(()=>import(`./ProgressBarMarkTooltip-C37lNwr5.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]),import.meta.url).catch(async e=>new Promise(()=>{}))),I={container:{k1xSpc:`x78zum5`,kXwgrk:`xdt5ytf`,kOIVth:`xzye2dw`,kzqmXN:`xh8yej3`,k7Eaqz:`x900493`,$$css:!0},fillDisabled:{kjBf7l:`xryqv0t`,$$css:!0},fill:{kzqmXN:`xh8yej3 xtyencx`,kZKoxP:`x5yr21d`,kMeerF:`xcthrzx`,k3XXqK:`x815t2r`,kjBf7l:`x3teovq`,kInvED:`xvr1dqx`,kaIpWk:`xjspbzw`,k3aq6I:`x8mk83g x13s8k5t x1xwfpud x10rjfdt`,k6sLGO:`x1so62im x1mfxj9n`,k1ekBW:`x11xpdln x18hto2h`,kIyJzY:`xo1noqr x12w9bfk`,kAMwcw:`xlr8y92`,$$css:!0},indeterminateFill:{kZKoxP:`x5yr21d`,kMeerF:`xcthrzx`,k3XXqK:`x815t2r`,kjBf7l:`x3teovq`,kInvED:`xvr1dqx`,kzqmXN:`xz84dc7 xie2s74`,kaIpWk:`xjspbzw`,kKVMdj:`xozk8ic xw39qp0 xcp3dgq xfqa98z`,k44tkh:`xmg6eyc x1p2ibn3`,kyAemX:`x4hg4is x10xcq22`,kILWW9:`x4q6aw4`,ko0y90:`xa4qsjk`,$$css:!0},mark:{kVAEAm:`x10l6tqk`,k87sOh:`xwa60dl`,kzqmXN:`x63cpjl`,kZKoxP:`xhovv34`,k3aq6I:`x11lhmoz xxk0uts`,$$css:!0}},L={accent:{kWkggS:`x1ewilqj`,$$css:!0},success:{kWkggS:`xnqi5zy`,$$css:!0},warning:{kWkggS:`x1glq4pb`,$$css:!0},error:{kWkggS:`x1q1zeae`,$$css:!0},neutral:{kWkggS:`xdomwnj`,$$css:!0},disabled:{kWkggS:`xdomwnj`,$$css:!0}},R={accent:{kWkggS:`x1azo05`,$$css:!0},success:{kWkggS:`x10xzikg`,$$css:!0},warning:{kWkggS:`x10xzikg`,$$css:!0},error:{kWkggS:`x10xzikg`,$$css:!0},neutral:{kWkggS:`x10xzikg`,$$css:!0},disabled:{kWkggS:`x10xzikg`,$$css:!0}},z={track:{kWkggS:`x19aspcf`,$$css:!0},trackDisabled:{kWkggS:`xdomwnj`,$$css:!0}},M.displayName=`ProgressBar`})))()}function ve({item:e,isExiting:t,onClose:n}){let r=O(),{key:i,duration:a}=e,o=(0,V.useEffectEvent)(()=>n?.(i)),[s,c]=(0,V.useState)(!1),[l,u]=(0,V.useState)(!1),d=s||l,f=(e.status??`info`)===`error`,[p,m]=(0,V.useState)(null),h=p??f,g=typeof a==`number`&&a>0?a*1e3:null,_=(0,V.useRef)(g);(0,V.useEffect)(()=>{_.current=g},[g]),(0,V.useEffect)(()=>{if(g===null||t||d)return;let e=_.current??g,n=Date.now(),r=window.setTimeout(()=>o(),e);return()=>{window.clearTimeout(r),_.current=Math.max(0,e-(Date.now()-n))}},[g,t,d]);let v=e.percent!==void 0||e.isProgressIndeterminate===!0,ee=!!(e.onCancel||e.onRetry||e.onAction),y=e.content!=null,b=(0,H.jsxs)(T,{gap:2,align:`center`,justify:`end`,wrap:`wrap`,children:[e.onCancel?(0,H.jsx)(C,{size:`sm`,variant:`ghost`,label:e.cancelText??r(`uic.common.cancel`),onClick:e.onCancel}):null,e.onRetry?(0,H.jsx)(C,{size:`sm`,variant:`secondary`,label:e.retryText??r(`uic.common.retry`),onClick:e.onRetry}):null,e.onAction&&e.actionText?(0,H.jsx)(C,{size:`sm`,variant:`ghost`,label:e.actionText,onClick:e.onAction}):null]});return(0,H.jsx)(`div`,{className:`uic-notification-stack__item`,"data-exiting":t?`true`:`false`,"data-notification-key":String(i),"data-status":e.status??`info`,"data-paused":d?`true`:`false`,onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),onFocus:()=>u(!0),onBlur:()=>u(!1),children:(0,H.jsx)(de,{status:e.status??`info`,title:y?e.content:(0,H.jsx)(`span`,{"data-testid":`notification-title`,children:e.title}),icon:e.icon,role:e.status===`error`||e.status===`warning`?`alert`:`status`,elevation:`high`,isDismissable:e.isClosable??!0,onDismiss:()=>n?.(i),endContent:ee?b:void 0,collapsible:{isOpen:h,onOpenChange:m},description:y?void 0:e.description||v?(0,H.jsxs)(D,{gap:2,align:`stretch`,children:[e.description?(0,H.jsx)(`div`,{className:`uic-notification-stack__body`,children:typeof e.description==`string`?(0,H.jsx)(x,{type:`supporting`,children:(0,H.jsx)(`span`,{"data-testid":`notification-description`,children:e.description})}):e.description}):null,v?(0,H.jsx)(M,{value:e.percent??0,max:100,label:e.progressLabel??(typeof e.title==`string`?e.title:r(`uic.NotificationStack.progress`)),isLabelHidden:!0,hasValueLabel:!e.isProgressIndeterminate,isIndeterminate:e.isProgressIndeterminate}):null]}):void 0,children:e.children?(0,H.jsx)(`div`,{className:`uic-notification-stack__body`,children:typeof e.children==`string`?(0,H.jsx)(x,{type:`supporting`,children:e.children}):e.children}):null})})}function B({notifications:e,onClose:t,maxVisible:n,className:r,"data-testid":i}){let[a,o]=(0,V.useState)([]),s=(0,V.useRef)([]),c=(0,V.useRef)(new Map),l=(0,V.useRef)(null),u=(0,V.useMemo)(()=>n?e.slice(-n):e,[e,n]),d=e.at(-1)?.key;(0,V.useEffect)(()=>{let e=l.current;e&&(e.scrollTop=e.scrollHeight)},[d]),(0,V.useEffect)(()=>{let t=new Set(e.map(e=>e.key)),n=s.current.filter(e=>!t.has(e.key));if(s.current=u,n.length===0)return;let r=new Set(n.map(e=>e.key));o(e=>[...e.filter(e=>!r.has(e.key)),...n]);let i=c.current;for(let{key:e}of n)window.clearTimeout(i.get(e)),i.set(e,window.setTimeout(()=>{i.delete(e),o(t=>t.filter(t=>t.key!==e))},ye))},[e,u]),(0,V.useEffect)(()=>{let e=c.current;return()=>{for(let t of e.values())window.clearTimeout(t);e.clear()}},[]);let f=new Set(u.map(e=>e.key)),p=a.filter(e=>!f.has(e.key)),m=u.length>0||p.length>0;return(0,V.useLayoutEffect)(()=>(ae(),()=>queueMicrotask(ae)),[m]),m?(0,H.jsxs)(`div`,{ref:l,className:[`uic-notification-stack`,r].filter(Boolean).join(` `),"data-testid":i,[oe]:``,role:`presentation`,children:[p.map(e=>(0,H.jsx)(ve,{item:e,isExiting:!0,onClose:t},e.key)),u.map(e=>(0,H.jsx)(ve,{item:e,isExiting:!1,onClose:t},e.key))]}):null}var V,H,ye;function be(){return(be=e((()=>{V=s(),ue(),S(),_e(),w(),E(),te(),k(),ie(),H=t(),ye=200,B.displayName=`NotificationStack`})))()}var U,W,xe,G,K,q,J,Y,X,Z,Q,Se;function $(){return($=e((()=>{i(),me(),be(),le(),U=t(),o(),{fn:W}=__STORYBOOK_MODULE_TEST__,xe={title:`Components/NotificationStack`,component:B,args:{onClose:W(),notifications:[{key:`saved`,title:`Settings saved`,status:`success`},{key:`update`,title:`A new version is available`,description:`Reload the page to use it.`}]},parameters:se(`400px`),render:function(e){let[t,n]=ce(e.notifications),r=t=>{e.onClose?.(t),n(e=>e.filter(e=>e.key!==t))};return(0,U.jsx)(B,{...e,notifications:t,onClose:r})}},G={},K={args:{notifications:[`info`,`success`,`warning`,`error`].map(e=>({key:e,title:`A ${e} notice`,description:`Supporting detail for the notice.`,status:e}))}},q={args:{notifications:[{key:`upload`,title:`Uploading 12 files`,description:`dataset-archive.zip`,percent:40,onCancel:W(),isClosable:!1},{key:`prepare`,title:`Preparing the export`,isProgressIndeterminate:!0,onCancel:W()}]}},J={args:{notifications:[{key:`failed`,title:`Upload failed`,description:`dataset-archive.zip`,status:`error`,onRetry:W(),children:`The connection closed before the upload finished.`}]}},Y={args:{notifications:[{key:`done`,title:`Upload finished`,description:`12 files were added to the folder.`,status:`success`,actionText:`View folder`,onAction:W()}]}},X={args:{notifications:[{key:`copied`,title:`Link copied`,status:`success`,duration:5}]}},Z={args:{maxVisible:3,notifications:Array.from({length:6},(e,t)=>({key:`notice-${t+1}`,title:`Notice ${t+1}`}))}},Q={args:{notifications:[{key:`custom`,title:`Report ready`,content:(0,U.jsx)(he,{title:`Report ready`,description:`monthly-usage.pdf`,footer:`Just now`})}]}},Se=[`Default`,`Statuses`,`Progress`,`ErrorWithDetail`,`WithAction`,`AutoClose`,`MaxVisible`,`CustomContent`],G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: (["info", "success", "warning", "error"] as const).map(
      (status): NotificationStackItem => ({
        key: status,
        title: \`A \${status} notice\`,
        description: "Supporting detail for the notice.",
        status,
      }),
    ),
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      {
        key: "upload",
        title: "Uploading 12 files",
        description: "dataset-archive.zip",
        percent: 40,
        onCancel: fn(),
        isClosable: false,
      },
      {
        key: "prepare",
        title: "Preparing the export",
        isProgressIndeterminate: true,
        onCancel: fn(),
      },
    ],
  },
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      {
        key: "failed",
        title: "Upload failed",
        description: "dataset-archive.zip",
        status: "error",
        onRetry: fn(),
        children: "The connection closed before the upload finished.",
      },
    ],
  },
}`,...J.parameters?.docs?.source},description:{story:"An error notice opens its detail (`children`) up front.",...J.parameters?.docs?.description}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      {
        key: "done",
        title: "Upload finished",
        description: "12 files were added to the folder.",
        status: "success",
        actionText: "View folder",
        onAction: fn(),
      },
    ],
  },
}`,...Y.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      { key: "copied", title: "Link copied", status: "success", duration: 5 },
    ],
  },
}`,...X.parameters?.docs?.source},description:{story:`Closes itself after five seconds; hovering or focusing it pauses the countdown.`,...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    maxVisible: 3,
    notifications: Array.from({ length: 6 }, (_, index) => ({
      key: \`notice-\${index + 1}\`,
      title: \`Notice \${index + 1}\`,
    })),
  },
}`,...Z.parameters?.docs?.source}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      {
        key: "custom",
        title: "Report ready",
        content: (
          <NotificationItem
            title="Report ready"
            description="monthly-usage.pdf"
            footer="Just now"
          />
        ),
      },
    ],
  },
}`,...Q.parameters?.docs?.source},description:{story:"`content` replaces the title, description and progress with a body of the caller's own.",...Q.parameters?.docs?.description}}}})))()}$();export{X as AutoClose,Q as CustomContent,G as Default,J as ErrorWithDetail,Z as MaxVisible,q as Progress,K as Statuses,Y as WithAction,Se as __namedExportsOrder,xe as default};