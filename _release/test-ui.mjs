// Loaded only by the temporary loopback build. No live activation switch.
import { createDelivery } from "./delivery.mjs"

if (location.hostname !== "127.0.0.1") throw Error("Local test only")
const form = document.querySelector("form")
const send = document.querySelector("#sendTest")
const message = document.querySelector("#deliveryStatus")
// Single-use diagnostic. The server supplies a fresh, searchable reference.
const reference = "UPCREST-QA-REFERENCE"
const deliver = createDelivery("xkjbjlbz", (url, options) => {
  const {name, email, business, description} = JSON.parse(options.body)
  return fetch(url, {...options, body: JSON.stringify({name, email, business, message: description})})
})
const fields = [...form.querySelectorAll("input,select,textarea")]
const fixture = ["Alex Sample","Fictional Studio","alex@example.com","Website repairs",
  reference + " | Fictional website repair enquiry. Please check the appointment form layout. No reply required.",
  "","",""]
document.querySelector("#example").addEventListener("click", () => {
  fields.forEach((field,i) => { field.value = fixture[i] })
})
const messages = {
  accepted:"HTTP acknowledgement only. Check Formspree submissions, spam and inbox separately.",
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
