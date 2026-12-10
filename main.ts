const s=require('fs'),f=s.readdirSync('/input')+''
s.writeFileSync('/output/'+f.slice(0,-3)+'.out',`${s.readFileSync('/input/'+f)}`.replace(/.*\n/,'').replace(/(.)\1*/g,(m,c)=>m.length+c))
