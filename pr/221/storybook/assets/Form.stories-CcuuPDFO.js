import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{Br as t,ci as n,li as r,si as i}from"./iframe-BLCwygyw.js";import{n as a,t as o}from"./Text-6HZ0AHfs.js";import{r as s,t as c}from"./Button-bH_oBO-Z.js";import{n as l,t as u}from"./HStack-igw3Rc6b.js";import{n as d,t as f}from"./VStack-CKCgm_CO.js";import{c as p,f as m,g as h,h as g,m as _,o as v,s as y,u as b}from"./formControl-BY6pv2Tl.js";import{n as x,t as S}from"./Selector-HyJiSgdE.js";import{n as C,t as w}from"./StepNumberInput-BitIxfmU.js";import{n as T,t as E}from"./TextInput-COJrcdtM.js";function D(e){let[t]=v.useForm(),[n,r]=(0,A.useState)(null);return(0,j.jsxs)(f,{gap:4,align:`stretch`,style:{maxWidth:480},children:[(0,j.jsxs)(v,{layout:`vertical`,initialValues:{storage:8},...e,form:t,onFinish:t=>{r(t),e.onFinish?.(t)},children:[(0,j.jsx)(b,{name:`name`,label:`Project name`,rules:[{required:!0,message:`Enter a project name.`},{min:3,message:`Use at least 3 characters.`}],children:(0,j.jsx)(E,{placeholder:`my-project`})}),(0,j.jsx)(b,{name:`email`,label:`Contact email`,tooltip:`Notifications about this project go here.`,rules:[{type:`email`,message:`Enter a valid email address.`}],children:(0,j.jsx)(E,{type:`email`,placeholder:`owner@example.com`})}),(0,j.jsx)(b,{name:`region`,label:`Region`,rules:[{required:!0,message:`Choose a region.`}],children:(0,j.jsx)(S,{options:N,placeholder:`Select a region`})}),(0,j.jsx)(b,{name:`storage`,label:`Storage`,extra:`Between 1 and 64 GiB.`,rules:[{validator:(e,t)=>t>=1&&t<=64?Promise.resolve():Promise.reject(Error(`Choose between 1 and 64 GiB.`))}],children:(0,j.jsx)(w,{label:`Storage`,isLabelHidden:!0,steps:[1,2,4,8,16,32,64],units:`GiB`})}),(0,j.jsxs)(u,{gap:2,children:[(0,j.jsx)(c,{type:`submit`,variant:`primary`,label:`Create project`}),(0,j.jsx)(c,{variant:`secondary`,label:`Reset`,onClick:()=>{t.resetFields(),r(null)}})]})]}),n?(0,j.jsxs)(o,{color:`secondary`,children:[`Submitted: `,JSON.stringify(n)]}):null]})}function O(e){return(0,j.jsx)(v,{layout:`vertical`,initialValues:{members:[`member@example.com`]},...e,style:{maxWidth:480},children:(0,j.jsx)(p,{name:`members`,rules:[{validator:(e,t)=>t&&t.length>0?Promise.resolve():Promise.reject(Error(`Add at least one member.`))}],children:(e,{add:t,remove:n},{errors:r})=>(0,j.jsxs)(f,{gap:2,align:`stretch`,children:[e.map((e,t)=>(0,j.jsxs)(u,{gap:2,vAlign:`start`,children:[(0,j.jsx)(b,{name:e.name,label:t===0?`Members`:void 0,rules:[{required:!0,message:`Enter an email address.`},{type:`email`,message:`Enter a valid email address.`}],style:{flex:1},children:(0,j.jsx)(E,{"aria-label":`Member ${t+1}`})}),(0,j.jsx)(c,{variant:`ghost`,label:`Remove`,onClick:()=>n(e.name)})]},e.key)),(0,j.jsx)(h,{errors:r}),(0,j.jsxs)(u,{gap:2,children:[(0,j.jsx)(c,{variant:`secondary`,label:`Add member`,onClick:()=>t()}),(0,j.jsx)(c,{type:`submit`,variant:`primary`,label:`Save`})]})]})})})}function k(e){let[t,n]=(0,A.useState)(!0),r=t?N:[...N].reverse();return(0,j.jsx)(v,{layout:`vertical`,...e,style:{maxWidth:480},children:(0,j.jsx)(b,{name:`region`,label:`Region`,labelExtra:(0,j.jsx)(c,{variant:`ghost`,size:`sm`,label:t?`Sort Z–A`:`Sort A–Z`,onClick:()=>n(e=>!e)}),children:(0,j.jsx)(S,{options:r,placeholder:`Select a region`})})})}var A,j,M,N,P,F,I,L,R,z,B;function V(){return(V=e((()=>{n(),A=i(),s(),l(),d(),a(),C(),x(),T(),g(),y(),j=t(),r(),{fn:M}=__STORYBOOK_MODULE_TEST__,N=[{value:`north`,label:`North`},{value:`south`,label:`South`},{value:`east`,label:`East`},{value:`west`,label:`West`}],P={title:`Components/Form`,component:_,subcomponents:{FormItem:b,FormItemVisual:m,FormList:p,ErrorList:h},args:{onFinish:M(),onFinishFailed:M(),onValuesChange:M()},argTypes:{layout:{control:`inline-radio`,options:[`vertical`,`horizontal`,`inline`]},size:{control:`inline-radio`,options:[`small`,`middle`,`large`]}},render:e=>(0,j.jsx)(D,{...e})},F={},I={args:{layout:`horizontal`,labelCol:{span:8},wrapperCol:{span:16}}},L={render:e=>(0,j.jsx)(O,{...e})},R={render:()=>(0,j.jsxs)(f,{gap:2,align:`stretch`,style:{maxWidth:480},children:[(0,j.jsx)(m,{label:`Project name`,fieldId:`visual-name`,required:!0,status:`error`,hasFeedback:!0,errors:[`Enter a project name.`],children:(0,j.jsx)(E,{id:`visual-name`,status:`error`})}),(0,j.jsx)(m,{label:`Contact email`,fieldId:`visual-email`,status:`warning`,hasFeedback:!0,warnings:[`This address has not been verified.`],children:(0,j.jsx)(E,{id:`visual-email`,status:`warning`,value:`owner@example.com`})}),(0,j.jsx)(m,{label:`Region`,fieldId:`visual-region`,status:`success`,hasFeedback:!0,extra:`Closest to your team.`,children:(0,j.jsx)(E,{id:`visual-region`,value:`North`})})]})},z={render:e=>(0,j.jsx)(k,{...e})},B=[`Default`,`HorizontalLayout`,`List`,`ItemVisual`,`LabelExtra`],F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  args: { layout: "horizontal", labelCol: { span: 8 }, wrapperCol: { span: 16 } },
}`,...I.parameters?.docs?.source}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  render: (args) => <MembersForm {...args} />,
}`,...L.parameters?.docs?.source}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  render: () => (
    <VStack gap={2} align="stretch" style={{ maxWidth: 480 }}>
      <FormItemVisual
        label="Project name"
        fieldId="visual-name"
        required
        status="error"
        hasFeedback
        errors={["Enter a project name."]}
      >
        <TextInput id="visual-name" status="error" />
      </FormItemVisual>
      <FormItemVisual
        label="Contact email"
        fieldId="visual-email"
        status="warning"
        hasFeedback
        warnings={["This address has not been verified."]}
      >
        <TextInput id="visual-email" status="warning" value="owner@example.com" />
      </FormItemVisual>
      <FormItemVisual
        label="Region"
        fieldId="visual-region"
        status="success"
        hasFeedback
        extra="Closest to your team."
      >
        <TextInput id="visual-region" value="North" />
      </FormItemVisual>
    </VStack>
  ),
}`,...R.parameters?.docs?.source},description:{story:"`FormItemVisual`: an item's layout without the form engine, for a field whose\nvalue and status the caller manages itself.",...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  render: (args) => <LabelExtraForm {...args} />,
}`,...z.parameters?.docs?.source}}}})))()}V();export{F as Default,I as HorizontalLayout,R as ItemVisual,z as LabelExtra,L as List,B as __namedExportsOrder,P as default};