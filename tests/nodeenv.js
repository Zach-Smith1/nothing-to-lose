// Loads the game's scripts into one Node vm context with small stand-ins for the page, so rules can be called directly.
const vm=require('vm'),fs=require('fs'),path=require('path');
const ROOT=process.env.NTL_ROOT||path.join(__dirname,'..');
function stub(){ // a do-nothing object that accepts any property, call or assignment
  const f=function(){};const p=new Proxy(f,{get:(t,k)=>k===Symbol.toPrimitive?()=>0:k==='length'?0:k==='then'?undefined:(k in t?t[k]:(t[k]=stub())),set:(t,k,v)=>{t[k]=v;return true},apply:()=>stub(),construct:()=>stub()});return p}
function load(files){
  const store={};
  const ctx={console,performance,Math,JSON,Date,Object,Array,Number,String,Set,Map,Promise,Symbol,RegExp,Error,parseInt,parseFloat,isNaN,
    setTimeout:()=>0,clearTimeout(){},setInterval:()=>0,clearInterval(){},requestAnimationFrame:()=>0,
    localStorage:{getItem:k=>k in store?store[k]:null,setItem:(k,v)=>{store[k]=String(v)},removeItem:k=>{delete store[k]}},
    document:stub(),navigator:stub(),location:{search:'',hash:''},ResizeObserver:function(){return stub()},IntersectionObserver:function(){return stub()},MutationObserver:function(){return stub()},Image:function(){return stub()},Path2D:function(){return stub()},AudioContext:function(){return stub()},addEventListener(){},matchMedia:()=>stub(),devicePixelRatio:1,innerWidth:390,innerHeight:780};
  ctx.window=ctx;ctx.self=ctx;vm.createContext(ctx);
  for(const f of files||['story.js','art.js','art2.js','art3.js','act2.js','paths.js','campaign.js','art4.js','act3.js','scenes3.js','court.js','act4.js','war.js','ch4.js','table4.js','game.js'])
    vm.runInContext(fs.readFileSync(path.join(ROOT,f),'utf8'),ctx,{filename:f});
  return ctx}
module.exports={load,stub,run:(ctx,code)=>vm.runInContext(code,ctx)};
if(require.main===module){const c=load();console.log(typeof c.st,typeof c.CAMP,typeof c.COURT,typeof c.ENDINGS,typeof c.END3)}
