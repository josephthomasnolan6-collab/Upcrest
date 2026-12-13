import assert from "node:assert/strict"
import {createDelivery} from "./delivery.mjs"

const inputs = ["Alex", "", "alex@example.com", "Website repairs", "Check sample layout", "", "", ""]
  .map(value => ({value, validity:{valid:true}, getAttribute:()=>null}))
const form = {querySelectorAll:()=>inputs}
let calls = 0
let reply
const submit = createDelivery("mockonly", async (url,options)=>{
  calls++
  assert.equal(url,"https://formspree.io/f/mockonly")
  assert.equal(JSON.parse(options.body).email,"alex@example.com")
  assert.equal(options.credentials,"omit")
  return reply
})
assert.throws(()=>createDelivery(""), /invalid/)
inputs[2].validity.valid=false
assert.equal(await submit(form),"invalid")
inputs[2].validity.valid=true
for (const [status,state] of [[400,"rejected"],[429,"limited"],[503,"unconfirmed"],[200,"unconfirmed"]]) {
  reply=new Response("invalid",{status})
  assert.equal(await submit(form),state)
}
assert.equal(await createDelivery("mockonly",async()=>{throw Error()})(form),"unconfirmed")
reply=Response.json({ok:true})
const first=submit(form)
assert.equal(await submit(form),"pending")
assert.equal(await first,"accepted")
assert.equal(await submit(form),"already-accepted")
assert.equal(calls,5)
console.log("PASS mock delivery only")
