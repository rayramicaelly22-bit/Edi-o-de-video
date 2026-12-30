// Uso: node render.js caminho/arquivo.html pasta-saida
// Cada elemento com class="peca" e um id vira pasta-saida/<id>.png, no tamanho real (escala 1).
// O HTML pode incluir os símbolos com: <!--#simbolos--> (substituído pelo conteúdo de simbolos.html).
const {chromium}=require('playwright');const path=require('path');const fs=require('fs');
(async()=>{
  const [html,out='saida']=process.argv.slice(2);fs.mkdirSync(out,{recursive:true});
  let src=fs.readFileSync(html,'utf8');
  src=src.replace('<!--#simbolos-->',fs.readFileSync(path.join(__dirname,'simbolos.html'),'utf8'));
  const tmp=path.join(path.dirname(path.resolve(html)),'.render-tmp.html');fs.writeFileSync(tmp,src);
  const b=await chromium.launch();
  const p=await b.newPage({viewport:{width:1080,height:1920},deviceScaleFactor:1});
  await p.goto('file://'+tmp);await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(400);
  for(const el of await p.$$('.peca')){const id=await el.getAttribute('id');await el.screenshot({path:path.join(out,id+'.png')});console.log(path.join(out,id+'.png'))}
  await b.close();fs.unlinkSync(tmp);
})();
