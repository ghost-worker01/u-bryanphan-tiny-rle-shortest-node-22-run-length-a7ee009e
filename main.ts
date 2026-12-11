let{globSync:g,readFileSync:r,writeFileSync:w}=require("fs"),f=g("/input/*")[0]
w(f.replace(/in/g,"out"),(r(f)+"").replace(/\d+\n|(.)\1*/g,(m,c)=>c?m.length+c:""))
