const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./ProgressBarMarkTooltip-BfXNYQ_l.js","./rolldown-runtime-Dxh6kD9_.js","./iframe-BR3D-ynJ.js","./preload-helper-DT1md7C8.js","./iframe-CWeUqZZw.css","./Tooltip-Cfz51CQ4.js","./useTooltip-CMR7vRg0.js","./useLayer-K43yOKBu.js","./layerScopedContext-BCZAcVaT.js","./gestureCounter-BziafS1B.js","./keyboardHeight-CUmjlHdj.js","./roles-C3UWgtyl.js","./overlayPaddingReset.stylex-C1SEJ5df.js","./pressFeedback-Br1FX6sk.js","./useMergedRefs-B7vk1Oh7.js","./mergeRefs-Cxz0JfX_.js","./useLayerDismissal-sdwIczDU.js","./focusOutline.stylex-BwXE1k-X.js","./isRenderable-C9UVkHLw.js","./tooltipPresentInterest-XCtPQqw_.js","./useClickableContainer-RLZzZnOv.js","./accessibleName-CcbqogBs.js"])))=>i.map(i=>d[i]);
import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Gr as t,Kt as n,fi as r,mi as i,pi as a,qt as o,st as s,ut as c}from"./iframe-BR3D-ynJ.js";import{n as l,t as u}from"./preload-helper-DT1md7C8.js";import{n as d,t as f}from"./useLocale-C5kZHwoi.js";import{A as p,P as m}from"./useLayer-K43yOKBu.js";import{n as h}from"./mergeProps-DQbGAvYt.js";import{c as g,t as _}from"./roles-C3UWgtyl.js";import{a as v,i as ee}from"./focusOutline.stylex-BwXE1k-X.js";import{n as y,t as b}from"./resolveMotion-CUbf4P32.js";import{n as x,t as S}from"./Text-8Owek3V_.js";import{r as C,t as w}from"./Button-Bi_4ayGK.js";import{n as T,t as te}from"./VisuallyHidden-BoyU43No.js";import{n as E,t as D}from"./HStack-D8Jo4txu.js";import{n as O,t as k}from"./VStack-gnmzeR6E.js";import{n as ne,t as re}from"./useUicTranslator-DwimEXUm.js";import{i as ie,o as ae,t as oe}from"./modalStack-QJdQuvYl.js";import{n as se,r as ce,t as le}from"./helpers-D-Hf3fHY.js";import{n as ue,t as de}from"./Banner-DS2_u0Ec.js";import{n as fe,r as pe}from"./numberParser-CmxAN2mC.js";import{n as me,t as he}from"./NotificationItem-CIj-8h5E.js";var A;function ge(){return(ge=e((()=>{A={fillTrackMs:1e3,curves:{fill:[0,0,1,1]},reducedMotionPulseMs:2e3,reducedMotionPulseFloor:.84,progressView:{heightPt:4,minimumFillHeights:2,emptyFillAlpha:0}}})))()}function _e(e){let t=y(e,A,`reducedMotionPulseMs`),n=y(e,m.curves.move);return{"--_progress-bar-pulse":`${t}ms`,"--_progress-bar-pulse-curve":g(`curve`,n),"--_progress-bar-pulse-floor":String(A.reducedMotionPulseFloor)}}function j({value:e=0,max:t=100,label:n,isLabelHidden:r=!1,hasValueLabel:i=!1,formatValueLabel:a,variant:s=`accent`,isIndeterminate:l=!1,isDisabled:u=!1,marks:f,xstyle:p,className:m,style:g,"data-testid":_,ref:v,...y}){let b=(0,M.useId)(),x=Number.isFinite(e)?e:0,S=Number.isFinite(t)?t:0,C=Math.min(Math.max(0,x),S),w=S>0?C/S*100:0,T=d(),E=a?a(C,S):fe(Math.round(w),T),D=i&&!l,O=u?`disabled`:s,k=Object.hasOwn(I,O)?O:`accent`,ne={"--_progress-bar-fill":`${w}%`},re=!l&&f?f.filter(e=>Number.isFinite(e.value)).map(e=>{let t=Math.min(Math.max(0,e.value),S),n=S>0?t/S*100:0;return{value:e.value,label:e.label,pct:n,isOnFill:w>0&&n<=w}}):[];return(0,N.jsxs)(`div`,{...y,ref:v,...h(c(`progress-bar`,{variant:s}),o(F.container,p),m,g),"data-testid":_,children:[!r||D?(0,N.jsxs)(`div`,{className:`x78zum5 x1qughib x1pha0wt`,children:[(0,N.jsx)(`span`,{id:b,...{0:{className:`xjm74w1 xw6l6zx x1e4wzip x1tgivj0`},2:{className:`xjm74w1 xw6l6zx x1e4wzip x1tgivj0 x10l6tqk x1i1rx1s xjm9jq1 x1717udv xkdpibf xb3r6kr xzpqnlu xuxw1ft xc342km`},1:{className:`xjm74w1 xw6l6zx x1e4wzip xnbbluu`},3:{className:`xjm74w1 xw6l6zx x1e4wzip x10l6tqk x1i1rx1s xjm9jq1 x1717udv xkdpibf xb3r6kr xzpqnlu xuxw1ft xc342km xnbbluu`}}[!!r<<1|!!u],children:n}),D&&(0,N.jsx)(`span`,{...{0:{className:`xjm74w1 xw6l6zx x1sodnla xv1l7n4`},1:{className:`xjm74w1 xw6l6zx x1sodnla xnbbluu`}}[!!u|0],children:E})]}):(0,N.jsx)(te,{id:b,children:n}),(0,N.jsxs)(`div`,{className:`x1n2onr6 xh8yej3`,children:[(0,N.jsx)(`div`,{role:`progressbar`,"aria-valuenow":l?void 0:C,"aria-valuemin":l?void 0:0,"aria-valuemax":l?void 0:S,"aria-labelledby":b,"aria-valuetext":l?void 0:E,...h(c(`progress-bar-track`),{0:{className:`xh8yej3 xdk7pt xwmxj5m xjspbzw xb3r6kr`},1:{className:`xh8yej3 xdk7pt xwmxj5m xjspbzw xb3r6kr xbyyjgo`}}[!!u|0]),children:l?(0,N.jsx)(`div`,{...h(c(`progress-bar-fill`,{variant:O}),o(F.indeterminateFill,I[k],u&&F.fillDisabled)),style:_e(null)}):(0,N.jsx)(`div`,{...h(c(`progress-bar-fill`,{variant:O}),o(F.fill,I[k],u&&F.fillDisabled)),style:ne})}),re.map(e=>{let t=(0,N.jsx)(`span`,{role:`img`,"aria-label":e.label,tabIndex:0,...h(c(`progress-bar-mark`,{variant:O,placement:e.isOnFill?`fill`:`track`}),o(ee.focusVisible,F.mark,e.isOnFill?L[k]:u?R.trackDisabled:R.track)),style:{insetInlineStart:`${e.pct}%`}});return(0,N.jsx)(M.Suspense,{fallback:t,children:(0,N.jsx)(P,{content:e.label,children:t})},`${e.value}:${e.label}`)})]})]})}var M,N,P,F,I,L,R;function z(){return(z=e((()=>{M=r(),n(),v(),s(),T(),_(),b(),f(),pe(),ge(),p(),N=t(),l(),P=(0,M.lazy)(async()=>u(()=>import(`./ProgressBarMarkTooltip-BfXNYQ_l.js`),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21]),import.meta.url).catch(async e=>new Promise(()=>{}))),F={container:{k1xSpc:`x78zum5`,kXwgrk:`xdt5ytf`,kOIVth:`xzye2dw`,kzqmXN:`xh8yej3`,k7Eaqz:`x900493`,$$css:!0},fillDisabled:{kjBf7l:`xryqv0t`,$$css:!0},fill:{kzqmXN:`xh8yej3 xtyencx`,kZKoxP:`x5yr21d`,kMeerF:`xcthrzx`,k3XXqK:`x815t2r`,kjBf7l:`x3teovq`,kInvED:`xvr1dqx`,kaIpWk:`xjspbzw`,k3aq6I:`x8mk83g x13s8k5t x1xwfpud x10rjfdt`,k6sLGO:`x1so62im x1mfxj9n`,k1ekBW:`x11xpdln x18hto2h`,kIyJzY:`xo1noqr x12w9bfk`,kAMwcw:`xlr8y92`,$$css:!0},indeterminateFill:{kZKoxP:`x5yr21d`,kMeerF:`xcthrzx`,k3XXqK:`x815t2r`,kjBf7l:`x3teovq`,kInvED:`xvr1dqx`,kzqmXN:`xz84dc7 xie2s74`,kaIpWk:`xjspbzw`,kKVMdj:`xozk8ic xw39qp0 xcp3dgq xfqa98z`,k44tkh:`xmg6eyc x1p2ibn3`,kyAemX:`x4hg4is x10xcq22`,kILWW9:`x4q6aw4`,ko0y90:`xa4qsjk`,$$css:!0},mark:{kVAEAm:`x10l6tqk`,k87sOh:`xwa60dl`,kzqmXN:`x63cpjl`,kZKoxP:`xhovv34`,k3aq6I:`x11lhmoz xxk0uts`,$$css:!0}},I={accent:{kWkggS:`x1ewilqj`,$$css:!0},success:{kWkggS:`xnqi5zy`,$$css:!0},warning:{kWkggS:`x1glq4pb`,$$css:!0},error:{kWkggS:`x1q1zeae`,$$css:!0},neutral:{kWkggS:`xdomwnj`,$$css:!0},disabled:{kWkggS:`xdomwnj`,$$css:!0}},L={accent:{kWkggS:`x1azo05`,$$css:!0},success:{kWkggS:`x10xzikg`,$$css:!0},warning:{kWkggS:`x10xzikg`,$$css:!0},error:{kWkggS:`x10xzikg`,$$css:!0},neutral:{kWkggS:`x10xzikg`,$$css:!0},disabled:{kWkggS:`x10xzikg`,$$css:!0}},R={track:{kWkggS:`x19aspcf`,$$css:!0},trackDisabled:{kWkggS:`xdomwnj`,$$css:!0}},j.displayName=`ProgressBar`})))()}function B({item:e,isExiting:t,onClose:n}){let r=ne(),{key:i,duration:a}=e,o=(0,H.useEffectEvent)(()=>n?.(i)),[s,c]=(0,H.useState)(!1),[l,u]=(0,H.useState)(!1),d=s||l,f=(e.status??`info`)===`error`,[p,m]=(0,H.useState)(null),h=p??f,g=typeof a==`number`&&a>0?a*1e3:null,_=(0,H.useRef)(g);(0,H.useEffect)(()=>{_.current=g},[g]),(0,H.useEffect)(()=>{if(g===null||t||d)return;let e=_.current??g,n=Date.now(),r=window.setTimeout(()=>o(),e);return()=>{window.clearTimeout(r),_.current=Math.max(0,e-(Date.now()-n))}},[g,t,d]);let v=e.percent!==void 0||e.isProgressIndeterminate===!0,ee=!!(e.onCancel||e.onRetry||e.onAction),y=e.content!=null,b=(0,U.jsxs)(D,{gap:2,align:`center`,justify:`end`,wrap:`wrap`,children:[e.onCancel?(0,U.jsx)(w,{size:`sm`,variant:`ghost`,label:e.cancelText??r(`uic.common.cancel`),onClick:e.onCancel}):null,e.onRetry?(0,U.jsx)(w,{size:`sm`,variant:`secondary`,label:e.retryText??r(`uic.common.retry`),onClick:e.onRetry}):null,e.onAction&&e.actionText?(0,U.jsx)(w,{size:`sm`,variant:`ghost`,label:e.actionText,onClick:e.onAction}):null]});return(0,U.jsx)(`div`,{className:`uic-notification-stack__item`,"data-exiting":t?`true`:`false`,"data-notification-key":String(i),"data-status":e.status??`info`,"data-paused":d?`true`:`false`,onMouseEnter:()=>c(!0),onMouseLeave:()=>c(!1),onFocus:()=>u(!0),onBlur:()=>u(!1),children:(0,U.jsx)(de,{status:e.status??`info`,title:y?e.content:(0,U.jsx)(`span`,{"data-testid":`notification-title`,children:e.title}),icon:e.icon,role:e.status===`error`||e.status===`warning`?`alert`:`status`,elevation:`high`,isDismissable:e.isClosable??!0,onDismiss:()=>n?.(i),endContent:ee?b:void 0,collapsible:{isOpen:h,onOpenChange:m},description:y?void 0:e.description||v?(0,U.jsxs)(k,{gap:2,align:`stretch`,children:[e.description?(0,U.jsx)(`div`,{className:`uic-notification-stack__body`,children:typeof e.description==`string`?(0,U.jsx)(S,{type:`supporting`,children:(0,U.jsx)(`span`,{"data-testid":`notification-description`,children:e.description})}):e.description}):null,v?(0,U.jsx)(j,{value:e.percent??0,max:100,label:e.progressLabel??(typeof e.title==`string`?e.title:r(`uic.NotificationStack.progress`)),isLabelHidden:!0,hasValueLabel:!e.isProgressIndeterminate,isIndeterminate:e.isProgressIndeterminate}):null]}):void 0,children:e.children?(0,U.jsx)(`div`,{className:`uic-notification-stack__body`,children:typeof e.children==`string`?(0,U.jsx)(S,{type:`supporting`,children:e.children}):e.children}):null})})}function V({notifications:e,onClose:t,maxVisible:n,className:r,"data-testid":i}){let[a,o]=(0,H.useState)([]),s=(0,H.useRef)([]),c=(0,H.useRef)(new Map),l=(0,H.useRef)(null),u=(0,H.useMemo)(()=>n?e.slice(-n):e,[e,n]),d=e.at(-1)?.key;(0,H.useEffect)(()=>{let e=l.current;e&&(e.scrollTop=e.scrollHeight)},[d]),(0,H.useEffect)(()=>{let t=new Set(e.map(e=>e.key)),n=s.current.filter(e=>!t.has(e.key));if(s.current=u,n.length===0)return;let r=new Set(n.map(e=>e.key));o(e=>[...e.filter(e=>!r.has(e.key)),...n]);let i=c.current;for(let{key:e}of n)window.clearTimeout(i.get(e)),i.set(e,window.setTimeout(()=>{i.delete(e),o(t=>t.filter(t=>t.key!==e))},ve))},[e,u]),(0,H.useEffect)(()=>{let e=c.current;return()=>{for(let t of e.values())window.clearTimeout(t);e.clear()}},[]);let f=new Set(u.map(e=>e.key)),p=a.filter(e=>!f.has(e.key)),m=u.length>0||p.length>0;return(0,H.useLayoutEffect)(()=>(ae(),()=>queueMicrotask(ae)),[m]),m?(0,U.jsxs)(`div`,{ref:l,className:[`uic-notification-stack`,r].filter(Boolean).join(` `),"data-testid":i,[oe]:``,role:`presentation`,children:[p.map(e=>(0,U.jsx)(B,{item:e,isExiting:!0,onClose:t},e.key)),u.map(e=>(0,U.jsx)(B,{item:e,isExiting:!1,onClose:t},e.key))]}):null}var H,U,ve;function ye(){return(ye=e((()=>{H=r(),ue(),C(),z(),E(),O(),x(),re(),ie(),U=t(),ve=200,V.displayName=`NotificationStack`})))()}var W,G,be,K,q,J,Y,X,Z,Q,$,xe;function Se(){return(Se=e((()=>{a(),me(),ye(),le(),W=t(),i(),{fn:G}=__STORYBOOK_MODULE_TEST__,be={title:`Components/NotificationStack`,component:V,args:{onClose:G(),notifications:[{key:`saved`,title:`Settings saved`,status:`success`},{key:`update`,title:`A new version is available`,description:`Reload the page to use it.`}]},parameters:se(`400px`),render:function(e){let[t,n]=ce(e.notifications),r=t=>{e.onClose?.(t),n(e=>e.filter(e=>e.key!==t))};return(0,W.jsx)(V,{...e,notifications:t,onClose:r})}},K={},q={args:{notifications:[`info`,`success`,`warning`,`error`].map(e=>({key:e,title:`A ${e} notice`,description:`Supporting detail for the notice.`,status:e}))}},J={args:{notifications:[{key:`upload`,title:`Uploading 12 files`,description:`dataset-archive.zip`,percent:40,onCancel:G(),isClosable:!1},{key:`prepare`,title:`Preparing the export`,isProgressIndeterminate:!0,onCancel:G()}]}},Y={args:{notifications:[{key:`failed`,title:`Upload failed`,description:`dataset-archive.zip`,status:`error`,onRetry:G(),children:`The connection closed before the upload finished.`}]}},X={args:{notifications:[{key:`done`,title:`Upload finished`,description:`12 files were added to the folder.`,status:`success`,actionText:`View folder`,onAction:G()}]}},Z={args:{notifications:[{key:`copied`,title:`Link copied`,status:`success`,duration:5}]}},Q={args:{maxVisible:3,notifications:Array.from({length:6},(e,t)=>({key:`notice-${t+1}`,title:`Notice ${t+1}`}))}},$={args:{notifications:[{key:`custom`,title:`Report ready`,content:(0,W.jsx)(he,{title:`Report ready`,description:`monthly-usage.pdf`,footer:`Just now`})}]}},xe=[`Default`,`Statuses`,`Progress`,`ErrorWithDetail`,`WithAction`,`AutoClose`,`MaxVisible`,`CustomContent`],K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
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
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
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
}`,...J.parameters?.docs?.source}}},Y.parameters={...Y.parameters,docs:{...Y.parameters?.docs,source:{originalSource:`{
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
}`,...Y.parameters?.docs?.source},description:{story:"An error notice opens its detail (`children`) up front.",...Y.parameters?.docs?.description}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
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
}`,...X.parameters?.docs?.source}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  args: {
    notifications: [
      { key: "copied", title: "Link copied", status: "success", duration: 5 },
    ],
  },
}`,...Z.parameters?.docs?.source},description:{story:`Closes itself after five seconds; hovering or focusing it pauses the countdown.`,...Z.parameters?.docs?.description}}},Q.parameters={...Q.parameters,docs:{...Q.parameters?.docs,source:{originalSource:`{
  args: {
    maxVisible: 3,
    notifications: Array.from({ length: 6 }, (_, index) => ({
      key: \`notice-\${index + 1}\`,
      title: \`Notice \${index + 1}\`,
    })),
  },
}`,...Q.parameters?.docs?.source}}},$.parameters={...$.parameters,docs:{...$.parameters?.docs,source:{originalSource:`{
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
}`,...$.parameters?.docs?.source},description:{story:"`content` replaces the title, description and progress with a body of the caller's own.",...$.parameters?.docs?.description}}}})))()}Se();export{Z as AutoClose,$ as CustomContent,K as Default,Y as ErrorWithDetail,Q as MaxVisible,J as Progress,q as Statuses,X as WithAction,xe as __namedExportsOrder,be as default};