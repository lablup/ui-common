import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{t}from"./jsx-runtime-MKhVqBIO.js";import{M as n,j as r}from"./useTheme-DWvwz3yQ.js";import{T as i,c as a,l as o,n as s,r as c,w as l}from"./iframe-DTvNisbB.js";import{n as u,t as d}from"./ChartTooltipSurface-sfRpIQqS.js";function f(e){return e.name??e.dataKey??``}function p(e){return e.color??e.fill??e.stroke}function m(e,t){return e==null?null:t.unit==null?e:(0,g.jsxs)(g.Fragment,{children:[e,t.unit]})}function h({active:e,payload:t,label:n,title:r,items:i,formatLabel:a,formatValue:o=m,children:s,...c}){if(e===!1)return null;let l=r===void 0?a?a(n):n:r,u=i??t?.map(e=>({name:f(e),value:o(e.value,e),color:p(e)}));return(0,g.jsx)(d,{...c,title:l,items:u,children:s})}var g;function _(){return(_=e((()=>{u(),g=t(),h.displayName=`ChartTooltipContent`;try{h.displayName=`ChartTooltipContent`,h.__docgenInfo={description:``,displayName:`ChartTooltipContent`,filePath:`/home/runner/work/ui-common/ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,methods:[],props:{active:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: whether the tooltip is shown for the hovered point. \`false\`
renders nothing; left out (used outside recharts) the content always
renders.`,name:`active`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`boolean`}},payload:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: one entry per series at the hovered point.`,name:`payload`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`readonly ChartTooltipPayloadItem[]`}},label:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`recharts: the hovered point's axis label.`,name:`label`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`ReactNode`}},title:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Title line. Defaults to `formatLabel(label)`; `null` leaves the title\nout for a rows-only tooltip.",name:`title`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`ReactNode`}},items:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Series rows. Default to one row per `payload` entry.",name:`items`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`readonly ChartTooltipItem[]`}},formatLabel:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:`Formats the title. Defaults to the label as it is.`,name:`formatLabel`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`((label: ReactNode) => ReactNode)`}},formatValue:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`}],description:"Formats a value. Defaults to the value and its `unit`.",name:`formatValue`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipContent.tsx`,name:`ChartTooltipContentProps`},required:!1,tags:{},type:{name:`((value: string | number | null, item: ChartTooltipPayloadItem) => ReactNode)`}},children:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Arbitrary content, rendered instead of `title` and `items`. Use it for a\nlayout the default two-part shape cannot express.",name:`children`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`ReactNode`}},className:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Extra classes on the surface. `className` stays after the surface's own.\nInside a lab `ChartTooltip` / `RadialTooltip` card the surface is an inner\nwrapper with no box, so its classes style that wrapper, not the balloon.",name:`className`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`string`}},style:{defaultValue:null,declarations:[{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`}],description:"Inline styles on the surface, e.g. a series-specific border. Inside a lab\n`ChartTooltip` / `RadialTooltip` card they apply to the inner wrapper, not\nthe balloon.",name:`style`,parent:{fileName:`ui-common/src/components/ChartTooltip/ChartTooltipSurface.tsx`,name:`ChartTooltipSurfaceProps`},required:!1,tags:{},type:{name:`CSSProperties`}}},tags:{}}}catch{}})))()}function v({theme:e}){return(0,b.jsx)(`div`,{style:{display:`grid`,gridTemplateColumns:`repeat(2, 320px)`},children:[`light`,`dark`].map(t=>(0,b.jsx)(l,{theme:e,mode:t,children:(0,b.jsx)(`div`,{style:{background:`var(--color-background-body)`,display:`flex`,justifyContent:`center`,padding:24},children:(0,b.jsx)(d,{title:`${t} page`,items:[{name:`Running`,value:`1,284`,color:`#FF7A00`},{name:`Pending`,value:`37`,color:`#6d9cfe`}]})})},t))})}function y(e){let[t=0,n=0,r=0]=(e.match(/[\d.]+/g)??[]).map(Number),i=e=>{let t=e/255;return t<=.03928?t/12.92:((t+.055)/1.055)**2.4};return .2126*i(t)+.7152*i(n)+.0722*i(r)}var b,x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=e((()=>{n(),i(),a(),s(),u(),_(),b=t(),{expect:x,waitFor:S}=__STORYBOOK_MODULE_TEST__,C={title:`Components/ChartTooltip`,component:d,subcomponents:{ChartTooltipContent:h},args:{title:`2026-12-07 09:00`,items:[{name:`Running sessions`,value:`1,284`,color:`#FF7A00`},{name:`Pending sessions`,value:`37`,color:`#6d9cfe`}]},argTypes:{title:{control:!1},items:{control:!1}},decorators:[e=>(0,b.jsx)(`div`,{style:{paddingBlock:24,paddingInline:32},children:(0,b.jsx)(e,{})})],parameters:{docs:{description:{component:"The dark balloon a chart tooltip draws, with two ways in.\n\n`ChartTooltipSurface` is the plain surface: a title line and series rows, or\nany children. `ChartTooltipContent` is the recharts adapter: pass it as a\n`Tooltip`'s `content` and recharts fills `active`, `payload` and `label`.\nEither way the balloon is Tooltip's: the same dark pair on a light page and\non a dark one, the same radius, font, padding and secondary text, and the\ntheme's `astryx-tooltip` class."}}}},w={play:async({canvas:e})=>{await x(e.getByText(`2026-12-07 09:00`)).toBeVisible(),await x(e.getByText(`Running sessions`)).toBeVisible(),await x(e.getByText(`1,284`)).toBeVisible()}},T={render:()=>(0,b.jsxs)(`div`,{style:{background:`var(--color-background-body)`,display:`inline-block`,paddingBlock:48,paddingInline:96},children:[(0,b.jsx)(h,{active:!0,label:`2026-12-07 09:00`,payload:[{dataKey:`running`,name:`Running`,value:1284,color:`#FF7A00`},{dataKey:`pending`,name:`Pending`,value:37,color:`#6d9cfe`},{dataKey:`quota`,name:`Quota`,value:62.5,unit:`%`,color:`#03a487`}]}),(0,b.jsx)(h,{active:!0,label:`Last week`,formatValue:e=>`${Number(e).toFixed(1)} GiB`,payload:[{dataKey:`used`,name:`Used storage`,value:42.25},{dataKey:`free`,name:`Free storage`,value:17.75}]})]}),play:async({canvas:e})=>{await x(e.getByText(`Running`)).toBeVisible(),await x(e.getByText(`1284`)).toBeVisible(),await x(e.getByText(`62.5%`)).toBeVisible(),await x(e.getByText(`42.3 GiB`)).toBeVisible()}},E={args:{children:(0,b.jsxs)(`div`,{style:{display:`flex`,flexDirection:`column`,gap:2},children:[(0,b.jsx)(`div`,{style:{fontWeight:600},children:`Maintenance window`}),(0,b.jsx)(`div`,{style:{color:`var(--color-text-secondary)`},children:`09:00–10:00, no new sessions`})]})},play:async({canvas:e})=>{await x(e.getByText(`Maintenance window`)).toBeVisible(),await x(e.getByText(`09:00–10:00, no new sessions`)).toBeVisible()}},D={render:(e,{globals:t})=>(0,b.jsx)(v,{theme:t.themeStyle===`neutral`?o:c}),play:async({canvasElement:e})=>{let t=[...e.querySelectorAll(`.uic-chart-tooltip-surface`)];x(t).toHaveLength(2);for(let e of t){let t=await S(()=>getComputedStyle(e).backgroundColor);x(t).toMatch(/^rgb\(/),x(y(t)).toBeLessThan(.05)}}},O=r({name:`chart-tooltip-page-bubble`,extends:c,components:{tooltip:{base:{"--chart-tooltip-background":`light-dark(#000000, #424242)`}}}}),k={render:()=>(0,b.jsx)(v,{theme:O}),play:async({canvasElement:e})=>{let t=await S(()=>{let t=[...e.querySelectorAll(`.uic-chart-tooltip-surface`)];return x(t).toHaveLength(2),t.map(e=>getComputedStyle(e).backgroundColor)});x(t).toEqual([`rgb(0, 0, 0)`,`rgb(66, 66, 66)`])}},A={args:{children:(0,b.jsx)(d,{title:`Inner surface`,items:[{name:`Running`,value:`1,284`,color:`#FF7A00`}]})},play:async({canvas:e})=>{let t=e.getByText(`Inner surface`).closest(`.uic-chart-tooltip-surface`),n=t.parentElement.closest(`.uic-chart-tooltip-surface`);x(n).not.toBeNull();let r=await S(()=>getComputedStyle(t).backgroundColor);x(r).not.toBe(`rgba(0, 0, 0, 0)`),x(getComputedStyle(t).paddingInlineStart).not.toBe(`0px`)}},j=[`Default`,`RechartsContent`,`CustomChildren`,`LightAndDark`,`ThemedBubble`,`NestedInPlainSurface`],w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvas
  }) => {
    await expect(canvas.getByText("2026-12-07 09:00")).toBeVisible();
    await expect(canvas.getByText("Running sessions")).toBeVisible();
    await expect(canvas.getByText("1,284")).toBeVisible();
  }
}`,...w.parameters?.docs?.source},description:{story:`A title and two series rows, the layout a recharts point usually needs.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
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
}`,...T.parameters?.docs?.source},description:{story:"`ChartTooltipContent` with the props recharts passes: `label` becomes the\ntitle and each `payload` entry becomes a row with its colour. `unit` is\nappended to the value, and `formatValue` replaces that.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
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
}`,...E.parameters?.docs?.source},description:{story:"`children` replaces the default layout when the content is not a title and\na list of series, e.g. a status with an explanatory line in secondary text.",...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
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
}`,...D.parameters?.docs?.source},description:{story:`The surface on a light and a dark page side by side.`,...D.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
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
}`,...k.parameters?.docs?.source},description:{story:"A theme styles the bubble through the component knob it reads,\n`--chart-tooltip-background`, set from `components.tooltip` on the\n`astryx-tooltip` class. The value wins over the inherited default pair, and\nits `light-dark()` follows the page.",...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    children: <ChartTooltipSurface title="Inner surface" items={[{
      name: "Running",
      value: "1,284",
      color: "#FF7A00"
    }]} />
  },
  play: async ({
    canvas
  }) => {
    const inner = canvas.getByText("Inner surface").closest<HTMLElement>(".uic-chart-tooltip-surface")!;
    const outer = inner.parentElement!.closest<HTMLElement>(".uic-chart-tooltip-surface")!;
    expect(outer).not.toBeNull();
    const background = await waitFor(() => getComputedStyle(inner).backgroundColor);
    expect(background).not.toBe("rgba(0, 0, 0, 0)");
    expect(getComputedStyle(inner).paddingInlineStart).not.toBe("0px");
  }
}`,...A.parameters?.docs?.source},description:{story:`A surface inside a plain surface (not a lab fork's card) keeps its own box:
only the forks' card makes a nested surface draw content alone.`,...A.parameters?.docs?.description}}}})))()}M();export{E as CustomChildren,w as Default,D as LightAndDark,A as NestedInPlainSurface,T as RechartsContent,k as ThemedBubble,j as __namedExportsOrder,C as default};