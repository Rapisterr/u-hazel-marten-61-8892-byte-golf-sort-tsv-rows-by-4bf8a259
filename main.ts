let{readFileSync:r,writeFileSync:w,readdirSync:d}=require('fs'),[f]=d('/input'),K=s=>s.split`	`[1].replace(/\d+/g,m=>m.padStart(99,0))
w(`/output/${f.slice(0,-2)}out`,(r('/input/'+f)+'').slice(0,-1).split`
`.sort((a,b)=>(a=K(a))<(b=K(b))?-1:a>b).join`
`+`
`)