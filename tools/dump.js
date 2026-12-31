const path=require('path');const B=require(path.join(__dirname,'../public/js/bank.js'));require('../public/js/bank-a.js');require('../public/js/bank-b.js');require('../public/js/bank-c.js');
const strip=s=>String(s).replace(/<svg[\s\S]*?<\/svg>/g,'').replace(/<span class="fr"><span>/g,'[').replace(/<\/span><span>/g,'/').replace(/<sup>/g,'^').replace(/<sub>/g,'_').replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ').replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/\s+/g,' ').trim();
const seed=+process.argv[2]||7;const only=process.argv[3];
for(const t of B.templates){if(only&&!only.split(',').includes(t.id))continue;const it=B.make(t,'pg',seed*1000+t.id.length*77);
console.log(`#${t.id} | ${strip(it.q).slice(0,300)}\n  OPS: ${it.opts.map(strip).join(' ; ')} => KUNCI ${strip(it.keyText)}\n  EXP: ${strip(it.exp).slice(0,260)}`);}
