import{_ as r}from"./Badge-SEBZcQJV.js";const k={title:"Components/Badge",component:r,argTypes:{color:{table:{type:{summary:["string: info, error, warning, success, gray, red, yellow, orange, green, blue, indigo, purple, pink"]}},options:["info","error","warning","success","gray","red","yellow","orange","green","blue","indigo","purple","pink"],control:{type:"select"}},size:{table:{type:{summary:["string: base, sm"]}},options:["base","sm"],control:{type:"select"}},icon:{table:{type:{summary:["string: Cancel, Checkmark, undefined"]}},options:["Cancel","Checkmark",null],control:{type:"select"}},removable:{control:{type:"boolean"}},removeLabel:{}}},e={render:z=>({setup:()=>({args:z}),components:{Badge:r},template:`
    <div id="root">
      <Badge v-bind="args" />
    </div>
  `}),args:{color:"blue",size:"base",icon:void 0,label:"Badge",removable:!1,removeLabel:void 0}},a={render:()=>({template:`
      <button class="badge badge--info">info</button>
      <button class="badge badge--warning">warning</button>
      <button class="badge badge--error">error</button>
      <button class="badge badge--success">success</button>
    `})},n={render:()=>({template:`
      <button class="badge badge--gray">gray</button>
      <button class="badge badge--red">red</button>
      <button class="badge badge--yellow">yellow</button>
      <button class="badge badge--orange">orange</button>
      <button class="badge badge--green">green</button>
      <button class="badge badge--blue">blue</button>
      <button class="badge badge--indigo">indigo</button>
      <button class="badge badge--purple">purple</button>
      <button class="badge badge--pink">pink</button>
    `})},t={render:()=>({template:`
      <button class="badge badge--base badge--gray">badge--base</button>
      <button class="badge badge--sm badge--gray">badge--sm</button>
    `})},s={render:()=>({template:`
      <div class="badge badge--gray badge--icon">
        <span class="badge__text">badge--icon</span>

        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="badge__icon icon icon--base">
          <path xmlns="http://www.w3.org/2000/svg" d="m17.153 7.066-4.8 4.801-4.779-4.779-.53.531 4.779 4.778-4.757 4.756.531.531 4.756-4.757 4.778 4.779.531-.53-4.779-4.779 4.801-4.8z" />
        </svg>

      </div>
    `})},o={render:()=>({components:{Badge:r},template:`
      <div class="flex flex-wrap items-center gap-2">
        <Badge label="Bern" color="gray" removable remove-label="Bern entfernen" />
        <Badge label="Wallis" color="gray" size="sm" removable remove-label="Wallis entfernen" />

        <div class="badge badge--gray badge--icon">
          <span class="badge__text">badge__remove</span>
          <button type="button" class="badge__remove" aria-label="badge__remove entfernen" title="badge__remove entfernen">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="badge__icon icon icon--base" aria-hidden="true">
              <path xmlns="http://www.w3.org/2000/svg" d="m17.153 7.066-4.8 4.801-4.779-4.779-.53.531 4.779 4.778-4.757 4.756.531.531 4.756-4.757 4.778 4.779.531-.53-4.779-4.779 4.801-4.8z" />
            </svg>
          </button>
        </div>
      </div>
    `})};var b,g,d;e.parameters={...e.parameters,docs:{...(b=e.parameters)==null?void 0:b.docs,source:{originalSource:`{
  render: args => ({
    setup: () => ({
      args
    }),
    components: {
      Badge
    },
    template: \`
    <div id="root">
      <Badge v-bind="args" />
    </div>
  \`
  }),
  args: {
    color: 'blue',
    size: 'base',
    icon: undefined,
    label: 'Badge',
    removable: false,
    removeLabel: undefined
  }
}`,...(d=(g=e.parameters)==null?void 0:g.docs)==null?void 0:d.source}}};var l,c,i;a.parameters={...a.parameters,docs:{...(l=a.parameters)==null?void 0:l.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <button class="badge badge--info">info</button>
      <button class="badge badge--warning">warning</button>
      <button class="badge badge--error">error</button>
      <button class="badge badge--success">success</button>
    \`
  })
}`,...(i=(c=a.parameters)==null?void 0:c.docs)==null?void 0:i.source}}};var u,p,m;n.parameters={...n.parameters,docs:{...(u=n.parameters)==null?void 0:u.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <button class="badge badge--gray">gray</button>
      <button class="badge badge--red">red</button>
      <button class="badge badge--yellow">yellow</button>
      <button class="badge badge--orange">orange</button>
      <button class="badge badge--green">green</button>
      <button class="badge badge--blue">blue</button>
      <button class="badge badge--indigo">indigo</button>
      <button class="badge badge--purple">purple</button>
      <button class="badge badge--pink">pink</button>
    \`
  })
}`,...(m=(p=n.parameters)==null?void 0:p.docs)==null?void 0:m.source}}};var v,w,_;t.parameters={...t.parameters,docs:{...(v=t.parameters)==null?void 0:v.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <button class="badge badge--base badge--gray">badge--base</button>
      <button class="badge badge--sm badge--gray">badge--sm</button>
    \`
  })
}`,...(_=(w=t.parameters)==null?void 0:w.docs)==null?void 0:_.source}}};var y,f,x;s.parameters={...s.parameters,docs:{...(y=s.parameters)==null?void 0:y.docs,source:{originalSource:`{
  render: () => ({
    template: \`
      <div class="badge badge--gray badge--icon">
        <span class="badge__text">badge--icon</span>

        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="badge__icon icon icon--base">
          <path xmlns="http://www.w3.org/2000/svg" d="m17.153 7.066-4.8 4.801-4.779-4.779-.53.531 4.779 4.778-4.757 4.756.531.531 4.756-4.757 4.778 4.779.531-.53-4.779-4.779 4.801-4.8z" />
        </svg>

      </div>
    \`
  })
}`,...(x=(f=s.parameters)==null?void 0:f.docs)==null?void 0:x.source}}};var B,h,S;o.parameters={...o.parameters,docs:{...(B=o.parameters)==null?void 0:B.docs,source:{originalSource:`{
  render: () => ({
    components: {
      Badge
    },
    template: \`
      <div class="flex flex-wrap items-center gap-2">
        <Badge label="Bern" color="gray" removable remove-label="Bern entfernen" />
        <Badge label="Wallis" color="gray" size="sm" removable remove-label="Wallis entfernen" />

        <div class="badge badge--gray badge--icon">
          <span class="badge__text">badge__remove</span>
          <button type="button" class="badge__remove" aria-label="badge__remove entfernen" title="badge__remove entfernen">
            <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" class="badge__icon icon icon--base" aria-hidden="true">
              <path xmlns="http://www.w3.org/2000/svg" d="m17.153 7.066-4.8 4.801-4.779-4.779-.53.531 4.779 4.778-4.757 4.756.531.531 4.756-4.757 4.778 4.779.531-.53-4.779-4.779 4.801-4.8z" />
            </svg>
          </button>
        </div>
      </div>
    \`
  })
}`,...(S=(h=o.parameters)==null?void 0:h.docs)==null?void 0:S.source}}};const C=["Example","ColorsStates","ColorsOther","Sizes","Icons","Removable"],E=Object.freeze(Object.defineProperty({__proto__:null,ColorsOther:n,ColorsStates:a,Example:e,Icons:s,Removable:o,Sizes:t,__namedExportsOrder:C,default:k},Symbol.toStringTag,{value:"Module"}));export{E as B,a as C,e as E,s as I,o as R,t as S,n as a};
