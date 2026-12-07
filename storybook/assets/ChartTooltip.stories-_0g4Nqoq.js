import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{a as n,t as r}from"./themeProps-pzDj2pDk.js";import{M as i,j as a}from"./useTheme-DWvwz3yQ.js";import{n as o,t as s}from"./MediaTheme-CQiJNKLn.js";import{T as c,c as l,l as u,n as d,r as f,w as p}from"./iframe-VlhigNzc.js";function m({title:e,items:t,children:r,className:i,style:a}){let{className:o}=n(`tooltip`),c=r!=null&&r!==!1&&r!==``,l=!c&&(e!=null||t!=null&&t.length>0);return!c&&!l?null:(0,h.jsx)(`div`,{className:i?`${o} uic-chart-tooltip-surface ${i}`:`${o} uic-chart-tooltip-surface`,style:a,children:(0,h.jsx)(s,{mode:`dark`,children:(0,h.jsx)(`div`,{className:`uic-chart-tooltip-content`,children:l?(0,h.jsxs)(`div`,{className:`uic-chart-tooltip-layout`,children:[e!=null&&(0,h.jsx)(`div`,{className:`uic-chart-tooltip-title`,children:e}),t!=null&&t.length>0&&(0,h.jsx)(`ul`,{className:`uic-chart-tooltip-items`,children:t.map((e,t)=>(0,h.jsxs)(`li`,{className:`uic-chart-tooltip-item`,children:[e.color!=null&&(0,h.jsx)(`span`,{"aria-hidden":`true`,className:`uic-chart-tooltip-swatch`,style:{backgroundColor:e.color}}),(0,h.jsx)(`span`,{className:`uic-chart-tooltip-name`,children:e.name}),(0,h.jsx)(`span`,{className:`uic-chart-tooltip-value`,children:e.value})]},t))})]}):r})})})}var h;function g(){return(g=e((()=>{o(),r(),h=t(),m.displayName=`ChartTooltipSurface`;try{m.displayName=`ChartTooltipSurface`,m.__docgenInfo={description:``,displayName:`ChartTooltipSurface`,filePath:`/home/runner/work/ui-common/ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,methods:[],props:{title:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:`Heading line, usually the hovered point's axis label.`,name:`title`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`ReactNode`}},items:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:`Series rows, rendered under the title.`,name:`items`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`readonly ChartTooltipItem[]`}},children:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Arbitrary content, rendered instead of `title` and `items`. Use it for a\nlayout the default two-part shape cannot express.",name:`children`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Extra classes on the surface. `className` stays after the surface's own.",name:`className`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:`Inline styles on the surface, e.g. a series-specific border.`,name:`style`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}})))()}function _(e){return e.name??e.dataKey??``}function v(e){return e.color??e.fill??e.stroke}function y(e,t){return e==null?null:t.unit==null?e:(0,x.jsxs)(x.Fragment,{children:[e,t.unit]})}function b({active:e,payload:t,label:n,title:r,items:i,formatLabel:a,formatValue:o=y,children:s,...c}){if(e===!1)return null;let l=r===void 0?a?a(n):n:r,u=i??t?.map(e=>({name:_(e),value:o(e.value,e),color:v(e)}));return(0,x.jsx)(m,{...c,title:l,items:u,children:s})}var x;function S(){return(S=e((()=>{g(),x=t(),b.displayName=`ChartTooltipContent`;try{b.displayName=`ChartTooltipContent`,b.__docgenInfo={description:``,displayName:`ChartTooltipContent`,filePath:`/home/runner/work/ui-common/ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,methods:[],props:{active:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: whether the tooltip is shown for the hovered point. \`false\`
renders nothing; left out (used outside recharts) the content always
renders.`,name:`active`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`boolean`}},payload:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: one entry per series at the hovered point.`,name:`payload`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`readonly ChartTooltipPayloadItem[]`}},label:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: the hovered point's axis label.`,name:`label`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`ReactNode`}},title:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Title line. Defaults to `formatLabel(label)`; `null` leaves the title\nout for a rows-only tooltip.",name:`title`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`ReactNode`}},items:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Series rows. Default to one row per `payload` entry.",name:`items`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`readonly ChartTooltipItem[]`}},formatLabel:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`Formats the title. Defaults to the label as it is.`,name:`formatLabel`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`((label: ReactNode) => ReactNode)`}},formatValue:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Formats a value. Defaults to the value and its `unit`.",name:`formatValue`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`((value: string | number | null, item: ChartTooltipPayloadItem) => ReactNode)`}},className:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Extra classes on the surface. `className` stays after the surface's own.",name:`className`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:`Inline styles on the surface, e.g. a series-specific border.`,name:`style`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`CSSProperties`}},children:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Arbitrary content, rendered instead of `title` and `items`. Use it for a\nlayout the default two-part shape cannot express.",name:`children`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`ReactNode`}}},tags:{}}}catch{}})))()}function C({theme:e}){return(0,T.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 320px)`},children:[`light`,`dark`].map(t=>(0,T.jsx)(p,{theme:e,mode:t,children:(0,T.jsx)(`div`,{style:{background:`var(--color-background-body)`,display:`flex`,justifyContent:`center`,padding:24},children:(0,T.jsx)(m,{title:`${t} page`,items:[{name:`Running`,value:`1,284`,color:`#FF7A00`},{name:`Pending`,value:`37`,color:`#6d9cfe`}]})})},t))})}function w(e){let[t=0,n=0,r=0]=(e.match(/[\d.]+/g)??[]).map(Number),i=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*i(t)+.7152*i(n)+.0722*i(r)}var T,E,D,O,k,A,j,M,N,P,F;function I(){return(I=e((()=>{i(),c(),l(),d(),g(),S(),T=t(),{expect:E,waitFor:D}=__STORYBOOK_MODULE_TEST__,O={title:`Components/ChartTooltip`,component:m,subcomponents:{ChartTooltipContent:b},args:{title:`2026-12-07 09:00`,items:[{name:`Running sessions`,value:`1,284`,color:`#FF7A00`},{name:`Pending sessions`,value:`37`,color:`#6d9cfe`}]},argTypes:{title:{control:!1},items:{control:!1}},decorators:[e=>(0,T.jsx)(`div`,{style:{paddingBlock:24,paddingInline:32},children:(0,T.jsx)(e,{})})],parameters:{docs:{description:{component:"The dark balloon a chart tooltip draws, with two ways in.\n\n`ChartTooltipSurface` is the plain surface: a title line and series rows, or\nany children. `ChartTooltipContent` is the recharts adapter: pass it as a\n`Tooltip`'s `content` and recharts fills `active`, `payload` and `label`.\nEither way the balloon is Tooltip's: the same dark pair on a light page and\non a dark one, the same radius, font, padding and secondary text, and the\ntheme's `astryx-tooltip` class."}}}},k={play:async({canvas:e})=>{await E(e.getByText(`2026-12-07 09:00`)).toBeVisible(),await E(e.getByText(`Running sessions`)).toBeVisible(),await E(e.getByText(`1,284`)).toBeVisible()}},A={render:()=>(0,T.jsxs)(`div`,{style:{background:`var(--color-background-body)`,display:`inline-block`,paddingBlock:48,paddingInline:96},children:[(0,T.jsx)(b,{active:!0,label:`2026-12-07 09:00`,payload:[{dataKey:`running`,name:`Running`,value:1284,color:`#FF7A00`},{dataKey:`pending`,name:`Pending`,value:37,color:`#6d9cfe`},{dataKey:`quota`,name:`Quota`,value:62.5,unit:`%`,color:`#03a487`}]}),(0,T.jsx)(b,{active:!0,label:`Last week`,formatValue:e=>`${Number(e).toFixed(1)} GiB`,payload:[{dataKey:`used`,name:`Used storage`,value:42.25},{dataKey:`free`,name:`Free storage`,value:17.75}]})]}),play:async({canvas:e})=>{await E(e.getByText(`Running`)).toBeVisible(),await E(e.getByText(`1284`)).toBeVisible(),await E(e.getByText(`62.5%`)).toBeVisible(),await E(e.getByText(`42.3 GiB`)).toBeVisible()}},j={args:{children:(0,T.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:2},children:[(0,T.jsx)(`div`,{style:{fontWeight:600},children:`Maintenance window`}),(0,T.jsx)(`div`,{style:{color:`var(--color-text-secondary)`},children:`09:00–10:00, no new sessions`})]})},play:async({canvas:e})=>{await E(e.getByText(`Maintenance window`)).toBeVisible(),await E(e.getByText(`09:00–10:00, no new sessions`)).toBeVisible()}},M={render:(e,{globals:t})=>(0,T.jsx)(C,{theme:t.themeStyle===`neutral`?u:f}),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.uic-chart-tooltip-surface`)];E(t).toHaveLength(2);for(let e of t){let t=await D(()=>getComputedStyle(e).backgroundColor);E(t).toMatch(/^rgb\(/),E(w(t)).toBeLessThan(.05)}}},N=a({name:`chart-tooltip-page-bubble`,extends:f,components:{tooltip:{base:{"--chart-tooltip-background":`light-dark(#000000, #424242)`}}}}),P={render:()=>(0,T.jsx)(C,{theme:N}),play:async({canvasElement:e})=>{let t=await D(()=>{let t=[...e.querySelectorAll(`.uic-chart-tooltip-surface`)];return E(t).toHaveLength(2),t.map(e=>getComputedStyle(e).backgroundColor)});E(t).toEqual([`rgb(0, 0, 0)`,`rgb(66, 66, 66)`])}},F=[`Default`,`RechartsContent`,`CustomChildren`,`LightAndDark`,`ThemedBubble`],k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("2026-12-07 09:00")).toBeVisible();
    await expect(canvas.getByText("Running sessions")).toBeVisible();
    await expect(canvas.getByText("1,284")).toBeVisible();
  }
}`,...k.parameters?.docs?.source},description:{story:`A title and two series rows, the layout a recharts point usually needs.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  render: () => <div style={{
    background: "var(--color-background-body)",
    display: "inline-block",
    paddingBlock: 48,
    paddingInline: 96
  }}>
      <ChartTooltipContent active label="2026-12-07 09:00" payload={[{
      dataKey: "running",
      name: "Running",
      value: 1284,
      color: "#FF7A00"
    }, {
      dataKey: "pending",
      name: "Pending",
      value: 37,
      color: "#6d9cfe"
    }, {
      dataKey: "quota",
      name: "Quota",
      value: 62.5,
      unit: "%",
      color: "#03a487"
    }]} />
      <ChartTooltipContent active label="Last week" formatValue={value => \`\${Number(value).toFixed(1)} GiB\`} payload={[{
      dataKey: "used",
      name: "Used storage",
      value: 42.25
    }, {
      dataKey: "free",
      name: "Free storage",
      value: 17.75
    }]} />
    </div>,
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("Running")).toBeVisible();
    await expect(canvas.getByText("1284")).toBeVisible();
    await expect(canvas.getByText("62.5%")).toBeVisible();
    await expect(canvas.getByText("42.3 GiB")).toBeVisible();
  }
}`,...A.parameters?.docs?.source},description:{story:"`ChartTooltipContent` with the props recharts passes: `label` becomes the\ntitle and each `payload` entry becomes a row with its colour. `unit` is\nappended to the value, and `formatValue` replaces that.",...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div style={{
      display: "flex",
      flexDirection: "column",
      gap: 2
    }}>
        <div style={{
        fontWeight: 600
      }}>Maintenance window</div>
        <div style={{
        color: "var(--color-text-secondary)"
      }}>
          09:00–10:00, no new sessions
        </div>
      </div>
  },
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("Maintenance window")).toBeVisible();
    await expect(canvas.getByText("09:00–10:00, no new sessions")).toBeVisible();
  }
}`,...j.parameters?.docs?.source},description:{story:"`children` replaces the default layout when the content is not a title and\na list of series, e.g. a status with an explanatory line in secondary text.",...j.parameters?.docs?.description}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  render: (_args, {
    globals
  }) => <BothPages theme={globals.themeStyle === "neutral" ? neutralTheme : lablupTheme} />,
  play: async ({
    canvasElement
  }) => {
    const surfaces = [...canvasElement.querySelectorAll<HTMLElement>(".uic-chart-tooltip-surface")];
    expect(surfaces).toHaveLength(2);
    for (const surface of surfaces) {
      const background = await waitFor(() => getComputedStyle(surface).backgroundColor);
      expect(background).toMatch(/^rgb\\(/);
      expect(luminance(background)).toBeLessThan(0.05);
    }
  }
}`,...M.parameters?.docs?.source},description:{story:`The surface on a light and a dark page side by side.`,...M.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  render: () => <BothPages theme={darkTheme} />,
  play: async ({
    canvasElement
  }) => {
    const backgrounds = await waitFor(() => {
      const surfaces = [...canvasElement.querySelectorAll<HTMLElement>(".uic-chart-tooltip-surface")];
      expect(surfaces).toHaveLength(2);
      return surfaces.map(surface => getComputedStyle(surface).backgroundColor);
    });
    expect(backgrounds).toEqual(["rgb(0, 0, 0)", "rgb(66, 66, 66)"]);
  }
}`,...P.parameters?.docs?.source},description:{story:"A theme styles the bubble through the component knob it reads,\n`--chart-tooltip-background`, set from `components.tooltip` on the\n`astryx-tooltip` class. The value wins over the inherited default pair, and\nits `light-dark()` follows the page.",...P.parameters?.docs?.description}}}})))()}I();export{j as CustomChildren,k as Default,M as LightAndDark,A as RechartsContent,P as ThemedBubble,F as __namedExportsOrder,O as default};