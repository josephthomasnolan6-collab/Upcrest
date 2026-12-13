// Loaded only by the temporary loopback build. No live activation switch.
import { createDelivery } from "./delivery.mjs"

if (location.hostname !== "127.0.0.1") throw Error("Local test only")
const form = document.querySelector("form")
const send = document.querySelector("#sendTest")
const message = document.querySelector("#deliveryStatus")
const deliver = createDelivery("xkjbjlbz")
const fields = [...form.querySelectorAll("input,select,textarea")]
const fixture = ["Alex Sample","Fictional Studio","alex@example.com","Business automation",
  "UPCREST-QA-7f19591 — fictional delivery check only. No reply or quote requested.",
  "https://example.com","Test only",""]
document.querySelector("#example").addEventListener("click", () => {
  fields.forEach((field,i) => { field.value = fixture[i] })
})
const messages = {
  accepted:"Formspree accepted the test. Confirm receipt in the designated inbox.",
  "already-accepted":"This test has already been accepted.",
  limited:"Provider limit reached. Draft retained. Do not retry.",
  rejected:"Provider rejected this test. Check the configuration. Draft retained.",
  invalid:"Only the built-in fictional example can be sent.",
  unconfirmed:"Delivery is unconfirmed. Check the provider before retrying."
}
let locked = false
send.onclick = async () => {
  if (locked) return
  if (document.querySelector("#trap").value || !fields.every((field,i)=>field.value === fixture[i])) {
    message.textContent = messages.invalid
    return
  }
  locked = true
  form.inert = true
  send.disabled = true
  message.textContent = "Sending fictional test…"
  const result = await deliver(form)
  document.querySelector("output").textContent = document.querySelector("output").textContent.replace("Draft only · Nothing sent", "Fictional test brief")
  form.inert = false
  message.textContent = messages[result]
  message.focus()
}
