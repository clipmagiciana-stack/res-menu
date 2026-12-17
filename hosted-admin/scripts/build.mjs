import {createStudio} from './studio.mjs';
import {build} from 'esbuild';
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
const source = await readFile('worker/index.js','utf8');
const split = source.indexOf(',media=');
const files = JSON.parse(source.slice('const files='.length,split));
const bundle = await build({
  entryPoints:['worker/design.jsx'],bundle:true,minify:true,write:false,
  outfile:'design.js',loader:{'.woff2':'dataurl'},define:{'process.env.NODE_ENV':'"production"'}
});
for(const asset of bundle.outputFiles) files[asset.path.endsWith('.css')?'design.css':'design.js']=asset.text;
const fonts = files['design.css'].match(/@font-face\{[^}]+\}/g) || [];
files['layout.css'] = fonts.join('') + await readFile('worker/layout.css','utf8');
const links = '<link rel="stylesheet" href="/layout.css"><script type="module" src="/design.js"></script>';

files['index.html']=files['index.html'].replace('</head>',links+'</head>');
await createStudio(files);
await mkdir('dist/server',{recursive:true});
await mkdir('dist/.openai',{recursive:true});
await copyFile('.openai/hosting.json','dist/.openai/hosting.json');
await writeFile('dist/server/index.js','const files='+JSON.stringify(files)+source.slice(split));
