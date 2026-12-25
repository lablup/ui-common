import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-DHBHpm9P.js";import{n as a,t as o}from"./DataGrid-D5NnoGrD.js";import{r as s,t as c}from"./Button-CH20D-WG.js";import{r as l,t as u}from"./DataGridExportModal-DwauZgDZ.js";import{r as d,t as f}from"./DataGridSettingsModal-DPUwVE2Q.js";var p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y;function X(){return(X=e((()=>{n(),p=i(),s(),a(),l(),d(),m=t(),r(),{fn:h}=__STORYBOOK_MODULE_TEST__,g=[`Compute`,`Storage`,`Network`],_=[`Running`,`Stopped`,`Pending`],v=[`region-a`,`region-b`,`region-c`],y=e=>Array.from({length:e},(e,t)=>{let n=t+1;return{id:`res-${String(n).padStart(3,`0`)}`,name:`resource-${String(n).padStart(2,`0`)}`,kind:g[t%g.length],status:_[t*7%_.length],region:v[t*5%v.length],cpu:t*3%16+1,memoryGiB:2**(t%6+1),createdAt:new Date(Date.UTC(2026,0,1+t*11%90)).toISOString().slice(0,10)}}),b=y(30),x=y(240),S=e=>(t,n)=>t[e].localeCompare(n[e]),C=e=>(t,n)=>t[e]-n[e],w=[{key:`name`,header:`Name`,renderCell:e=>e.name,sortKey:`name`,compare:S(`name`),isAlwaysVisible:!0,exportKeys:[`name`]},{key:`kind`,header:`Kind`,renderCell:e=>e.kind,sortKey:`kind`,compare:S(`kind`),exportKeys:[`kind`]},{key:`status`,header:`Status`,renderCell:e=>e.status,sortKey:`status`,compare:S(`status`),exportKeys:[`status`]},{key:`region`,header:`Region`,renderCell:e=>e.region,exportKeys:[`region`]},{key:`cpu`,header:`CPU`,renderCell:e=>e.cpu,align:`end`,width:90,sortKey:`cpu`,compare:C(`cpu`),exportKeys:[`cpu`]},{key:`memory`,header:`Memory`,renderCell:e=>`${e.memoryGiB} GiB`,align:`end`,width:110,sortKey:`memory`,compare:C(`memoryGiB`),exportKeys:[`memory_gib`]},{key:`createdAt`,header:`Created`,renderCell:e=>e.createdAt,width:130,sortKey:`createdAt`,compare:S(`createdAt`),exportKeys:[`created_at`]}],T={title:`Components/DataGrid`,component:o,subcomponents:{DataGridSettingsModal:f,DataGridExportModal:u},args:{data:b,columns:w,idKey:`id`,onSortChange:h()}},E={},D={render:function(e){let[t,n]=(0,p.useState)({sortKey:`cpu`,direction:`descending`});return(0,m.jsx)(o,{...e,sort:t,onSortChange:t=>{e.onSortChange?.(t),n(t)}})}},O={render:function(e){let[t,n]=(0,p.useState)([`res-001`,`res-004`]);return(0,m.jsx)(o,{...e,selection:{selectedKeys:t,onChange:e=>n(e),getIsItemEnabled:e=>e.status!==`Pending`,getRowLabel:e=>e.name}})}},k={render:function(e){let[t,n]=(0,p.useState)([`res-001`]);return(0,m.jsx)(o,{...e,selection:{selectedKeys:t,onChange:n,getRowLabel:e=>e.name,isSelectAllHidden:!0}})}},A={args:{isResizable:!0,columns:w.map(e=>({...e,width:e.width??160}))}},j={args:{isResizable:!1}},M={args:{isResizable:!0,columns:w.map(e=>({...e,width:e.width??160,isResizable:e.key!==`createdAt`}))}},N={args:{scrollWidth:1400,columns:w.map(e=>e.key===`name`?{...e,pin:`start`,width:180}:e.key===`createdAt`?{...e,pin:`end`}:e)}},P={args:{pagination:!1,maxHeight:320}},F={args:{columns:w.map(e=>e.key===`cpu`||e.key===`memory`?{...e,groupHeader:`Allocation`}:e)}},I={args:{expansion:{renderExpandedRow:e=>`${e.name} runs in ${e.region} with ${e.cpu} CPU and ${e.memoryGiB} GiB memory.`,getIsRowExpandable:e=>e.kind===`Compute`,onExpandedKeysChange:h()}}},L={args:{columnSettings:{defaultOverrides:{region:{hidden:!0}},onOverridesChange:h()}}},R={args:{columnSettings:{hasButton:!1,defaultOverrides:{region:{hidden:!0}},onOverridesChange:h()}}},z={args:{csvExport:{supportedKeys:[`name`,`kind`,`status`,`region`,`cpu`,`memory_gib`],onExport:h(async e=>{}),notice:`The export includes at most 1,000 rows.`}}},B={render:function(e){let[t,n]=(0,p.useState)(1),[r,i]=(0,p.useState)(10);return(0,m.jsx)(o,{...e,data:x.slice((t-1)*r,t*r),pagination:{page:t,pageSize:r,totalItems:x.length,onChange:(e,t)=>{n(e),i(t)}}})}},V={args:{data:x,columnSettings:{onOverridesChange:h()}},render:e=>(0,m.jsx)(`div`,{style:{width:360,overflow:`hidden`},children:(0,m.jsx)(o,{...e})})},H={args:{data:b.slice(0,5),pagination:!1}},U={args:{isLoading:!0}},W={args:{data:[]}},G={args:{data:[],emptyState:`No resources match the filter.`}},K={render:function(){let[e,t]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Open settings`,onClick:()=>t(!0)}),(0,m.jsx)(f,{isOpen:e,onOpenChange:t,columns:w.map(e=>({key:e.key,label:String(e.header),isAlwaysVisible:e.isAlwaysVisible})),visibleColumnKeys:[`name`,`kind`,`status`,`cpu`],onApply:h()})]})}},q={args:{onRowClick:h()}},J={render:function(){let[e,t]=(0,p.useState)(!1);return(0,m.jsxs)(m.Fragment,{children:[(0,m.jsx)(c,{label:`Open export`,onClick:()=>t(!0)}),(0,m.jsx)(u,{isOpen:e,onOpenChange:t,columns:w.map(e=>({key:e.key,label:String(e.header),exportKeys:e.exportKeys??[]})),supportedKeys:[`name`,`kind`,`status`,`cpu`],onExport:h()})]})}},Y=[`Default`,`Sorting`,`Selection`,`SelectAllHidden`,`ColumnResizing`,`NotResizable`,`FixedWidthColumn`,`PinnedColumns`,`StickyHeader`,`GroupHeaders`,`Expansion`,`ColumnSettings`,`ColumnSettingsWithoutButton`,`CsvExport`,`ServerPagination`,`NarrowContainer`,`WithoutPagination`,`Loading`,`Empty`,`CustomEmptyState`,`SettingsModal`,`ClickableRows`,`ExportModal`],E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{}`,...E.parameters?.docs?.source}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [sort, setSort] = useState<DataGridSort | null>({
      sortKey: "cpu",
      direction: "descending",
    });
    return (
      <DataGrid<Resource>
        {...args}
        sort={sort}
        onSortChange={(next) => {
          args.onSortChange?.(next);
          setSort(next);
        }}
      />
    );
  },
}`,...D.parameters?.docs?.source}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selectedKeys, setSelectedKeys] = useState<DataGridKey[]>([
      "res-001",
      "res-004",
    ]);
    return (
      <DataGrid<Resource>
        {...args}
        selection={{
          selectedKeys,
          onChange: (keys) => setSelectedKeys(keys),
          getIsItemEnabled: (r) => r.status !== "Pending",
          getRowLabel: (r) => r.name,
        }}
      />
    );
  },
}`,...O.parameters?.docs?.source}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [selectedKeys, setSelectedKeys] = useState<DataGridKey[]>(["res-001"]);
    return (
      <DataGrid<Resource>
        {...args}
        selection={{
          selectedKeys,
          onChange: setSelectedKeys,
          getRowLabel: (r) => r.name,
          isSelectAllHidden: true,
        }}
      />
    );
  },
}`,...k.parameters?.docs?.source}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    isResizable: true,
    columns: COLUMNS.map((column) => ({ ...column, width: column.width ?? 160 })),
  },
}`,...A.parameters?.docs?.source}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  args: { isResizable: false },
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  args: {
    isResizable: true,
    columns: COLUMNS.map((column) => ({
      ...column,
      width: column.width ?? 160,
      isResizable: column.key !== "createdAt",
    })),
  },
}`,...M.parameters?.docs?.source},description:{story:`One column keeps its width while the others can be resized.`,...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  args: {
    scrollWidth: 1400,
    columns: COLUMNS.map((column) =>
      column.key === "name"
        ? { ...column, pin: "start" as const, width: 180 }
        : column.key === "createdAt"
          ? { ...column, pin: "end" as const }
          : column,
    ),
  },
}`,...N.parameters?.docs?.source}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  args: { pagination: false, maxHeight: 320 },
}`,...P.parameters?.docs?.source}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  args: {
    columns: COLUMNS.map((column) =>
      column.key === "cpu" || column.key === "memory"
        ? { ...column, groupHeader: "Allocation" }
        : column,
    ),
  },
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: {
    expansion: {
      renderExpandedRow: (r) =>
        \`\${r.name} runs in \${r.region} with \${r.cpu} CPU and \${r.memoryGiB} GiB memory.\`,
      getIsRowExpandable: (r) => r.kind === "Compute",
      onExpandedKeysChange: fn(),
    },
  },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    columnSettings: {
      defaultOverrides: { region: { hidden: true } },
      onOverridesChange: fn(),
    },
  },
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  args: {
    columnSettings: {
      hasButton: false,
      defaultOverrides: { region: { hidden: true } },
      onOverridesChange: fn(),
    },
  },
}`,...R.parameters?.docs?.source},description:{story:`The overrides apply, and the grid shows no settings button of its own.`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  args: {
    csvExport: {
      supportedKeys: ["name", "kind", "status", "region", "cpu", "memory_gib"],
      onExport: fn(async (_keys: string[]) => {}),
      notice: "The export includes at most 1,000 rows.",
    },
  },
}`,...z.parameters?.docs?.source}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  render: function Render(args) {
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    return (
      <DataGrid<Resource>
        {...args}
        data={MANY_RESOURCES.slice((page - 1) * pageSize, page * pageSize)}
        pagination={{
          page,
          pageSize,
          totalItems: MANY_RESOURCES.length,
          onChange: (nextPage, nextSize) => {
            setPage(nextPage);
            setPageSize(nextSize);
          },
        }}
      />
    );
  },
}`,...B.parameters?.docs?.source}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    data: MANY_RESOURCES,
    columnSettings: { onOverridesChange: fn() },
  },
  render: (args) => (
    <div style={{ width: 360, overflow: "hidden" }}>
      <DataGrid<Resource> {...args} />
    </div>
  ),
}`,...V.parameters?.docs?.source},description:{story:`In a narrow, clipping container the bottom bar wraps instead of being cut off.`,...V.parameters?.docs?.description}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  args: { data: RESOURCES.slice(0, 5), pagination: false },
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  args: { isLoading: true },
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  args: { data: [] },
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  args: { data: [], emptyState: "No resources match the filter." },
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button label="Open settings" onClick={() => setIsOpen(true)} />
        <DataGridSettingsModal
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          columns={COLUMNS.map((column) => ({
            key: column.key,
            label: String(column.header),
            isAlwaysVisible: column.isAlwaysVisible,
          }))}
          visibleColumnKeys={["name", "kind", "status", "cpu"]}
          onApply={fn()}
        />
      </>
    );
  },
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  args: { onRowClick: fn() },
}`,...q.parameters?.docs?.source},description:{story:`Rows open on click; Tab reaches each row's visually hidden button.`,...q.parameters?.docs?.description}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  render: function Render() {
    const [isOpen, setIsOpen] = useState(false);
    return (
      <>
        <Button label="Open export" onClick={() => setIsOpen(true)} />
        <DataGridExportModal
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          columns={COLUMNS.map((column) => ({
            key: column.key,
            label: String(column.header),
            exportKeys: column.exportKeys ?? [],
          }))}
          supportedKeys={["name", "kind", "status", "cpu"]}
          onExport={fn()}
        />
      </>
    );
  },
}`,...J.parameters?.docs?.source}}}})))()}X();export{q as ClickableRows,A as ColumnResizing,L as ColumnSettings,R as ColumnSettingsWithoutButton,z as CsvExport,G as CustomEmptyState,E as Default,W as Empty,I as Expansion,J as ExportModal,M as FixedWidthColumn,F as GroupHeaders,U as Loading,V as NarrowContainer,j as NotResizable,N as PinnedColumns,k as SelectAllHidden,O as Selection,B as ServerPagination,K as SettingsModal,D as Sorting,P as StickyHeader,H as WithoutPagination,Y as __namedExportsOrder,T as default};