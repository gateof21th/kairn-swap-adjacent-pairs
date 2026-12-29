import{readdirSync as r,readFileSync as f,writeFileSync as w}from"fs";
let{MAKEFUN_INPUT_DIR:i="/input",MAKEFUN_OUTPUT_DIR:o="/output"}=process.env,n=r(i)[0];
w(o+"/"+n.slice(0,-2)+"out",(""+f(i+"/"+n)).replace(/([^\n])([^\n])/gu,"$2$1"));
