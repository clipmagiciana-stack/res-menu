import {readFile} from 'node:fs/promises';

export async function createStudio(files) {
  const menuScript = Object.keys(files).find(key => /^assets\/index-.*\.js$/.test(key));
  let shared = files[menuScript];
  // The original menu ships as a compiled bundle. Fail the build if its hooks change.
  function replaceOnce(before, after) {
    if (shared.split(before).length !== 2) throw Error('Menu integration changed: ' + before);
    shared = shared.replace(before, () => after);
  }
  replaceOnce('w(O.filter(K=>!K.hidden))','w(isStudio ? O : O.filter(K=>!K.hidden))');
  replaceOnce('const N=setInterval(f,15e3);return()=>clearInterval(N)',
    'const N=setInterval(f,15e3);window.addEventListener("menu-saved",f);return()=>{clearInterval(N);window.removeEventListener("menu-saved",f)}');
  replaceOnce('[Ot,_t]=Cl.useState("all")','[Ot,_t]=Cl.useState(isStudio && fn.includes(location.hash.slice(1).split("/")[0]) ? location.hash.slice(1).split("/")[0] : "all")');
  replaceOnce('ht=f=>{_t(f),','ht=f=>{if(isStudio)history.replaceState(null,"","#"+f);_t(f),');
  replaceOnce('className:"dish-copy",children:[','className:"dish-copy",children:[');
  replaceOnce('children:[Kt(f),','children:[isStudio && f.hidden && g.jsx("span",{className:"hidden-label",children:"Hidden"}),Kt(f),');
  replaceOnce('className:"dish-media",children:[', 'className:"dish-media",children:[isStudio && g.jsx("button",{className:"edit-product",onClick:()=>window.openProduct(f.category,f.id),"aria-label":"Edit "+Al(f),children:"Edit"}),');
  replaceOnce('className:"section-line"})','className:"section-line"}),isStudio && g.jsx("button",{className:"new-product",onClick:()=>window.openProduct(f,"new"),children:"+ Add dish"})');
  files[menuScript] = 'const isStudio=location.pathname.endsWith("/admin.html");\n' + shared;
  files['editor.html'] = files['admin.html']
    .replace('location.hash = c;', 'if (window.parent !== window) { parent.postMessage({type:"menu-saved", category:c}, location.origin); return; } location.hash = c;')
    .replace('</style>', '</style><link rel="stylesheet" href="/layout.css"><style>body>header,main>a:first-child{display:none}body>main h1{margin:16px 0;font-size:28px}body>main form{padding:0;border:0;background:transparent;overflow:visible}footer.bar{background:#f5f6f5}</style>');
  files['admin.html'] = files['index.html']
    .replace('<title>Lagon — Island Kitchen</title>', '<title>Lagon · Menu studio</title><meta name="robots" content="noindex">')
    .replace('<body>', '<body class="studio"><script src="/studio.js"></script>');
  files['studio.js'] = await readFile('worker/studio.js','utf8');
}
