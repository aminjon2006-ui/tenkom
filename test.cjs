const fs=require('fs'),vm=require('vm'),assert=require('assert');
let code=fs.readFileSync(process.argv[2],'utf8').split('<script>')[1].split('</script>')[0];
let nodes={},element=id=>nodes[id]??={style:{},add(){},append(){}};
vm.runInNewContext(code,{document:{getElementById:element,querySelector:element},Option:function(){},localStorage:{getItem(){return ''}}});
let n=0,yes=0;
for(let a=10;a<=19;a++)for(let b=11;b<=20;b++)for(let dur=1;dur<=4;dur++)for(let lim=20;lim<=35;lim++){
 for(let [k,v] of Object.entries({a,b,dur,lim}))element(k).value=v;
 element('a').onchange();
 let x='Нет вариантов',streak=0;
 for(let h=a;h<b;h++){
 streak=[24,27,30,31,32,31,29,27,25,23][h-10]<=lim?streak+1:0;
 if(streak===dur){x=(h+1-dur)+':00–'+(h+1)+':00';yes++;break}
 }
 assert.equal(element('time').textContent,x);assert.equal(element('nav').style.display,x==='Нет вариантов'?'none':'flex');n++
}
console.log({n,yes,no:n-yes})
