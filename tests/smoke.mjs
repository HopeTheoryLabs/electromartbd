// Exercise actual inline storefront logic with a minimal DOM test double. No network.
import fs from 'node:fs'
import vm from 'node:vm'
import assert from 'node:assert/strict'
const raw=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8')
const js=raw.split('<script>')[1].split('</script>')[0]
assert(!/\b(fetch|XMLHttpRequest|sendBeacon|localStorage|sessionStorage)\b/.test(js))
const elements=new Map()
const document={getElementById(id){
 if(!elements.has(id)) elements.set(id,{value:'',innerHTML:'',open:false,showModal(){this.open=true},close(){this.open=false},scrollIntoView(){}})
 return elements.get(id)
}}
const context=vm.createContext({document,assert})
vm.runInContext(js,context)
vm.runInContext(`
assert.equal(items.length,51)
toggleSaved(0,{setAttribute(){}});assert.equal(saved.size,1);savedParts();assert.ok($('inside').innerHTML.includes('Uno R3 SMD'));toggleSaved(0);assert.equal(saved.size,0);d.close()
assert.equal(new Set(items.slice(0,49).map(r=>r.u)).size,49)
assert.equal(new Set(Object.values(cats).flat()).size,49)
assert.equal(Object.values(cats).flat().length,49)
limit=49;render();assert.equal($('results').innerHTML.split('<article').length-1,49)
q.value='rfid';q.oninput();assert.match($('results').innerHTML,/Attendance/i)
q.value='no_such_item';q.oninput();assert.match($('results').innerHTML,/No matches/)
for(const [base,variant,p,bn] of [[48,49,2000,'২,০০০'],[47,50,850,'৮৫০']]){
 robot(base,true);assert.ok($('inside').innerHTML.includes(bn));assert.equal(items[variant].p,p)
 robot(base,false);assert.ok(!$('inside').innerHTML.includes(bn))
 add(variant);add(variant);assert.equal(subtotal(),p*2);add(variant,-2);assert.equal(keys().length,0)
}
meter();assert.ok($('sum').innerHTML.includes('1,145'));pick(0,false);bundle();assert.equal(subtotal(),625)
assert.equal(keys().length,4)
assert.match($('total').innerHTML,/unconfirmed/)
fees[0]='88';total();assert.ok($('total').innerHTML.includes('713'))
zone=1;total();assert.match($('total').innerHTML,/unconfirmed/)
draft(0);assert.match($('inside').innerHTML,/Delivery fee requested/)
meterIds.forEach(i=>pick(i,false));assert.match($('sum').innerHTML,/already have/)
`,context)
console.log('PASS: 49 listings, search, variants, cart, planner, delivery zones and offline draft')

