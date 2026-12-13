// Only the isolated release candidate imports this module. Require an explicit
// transport so missing configuration never falls back to a real request.
import { createDelivery } from "./delivery.mjs"

export function bindEnquiry(transport, simulation) {
  if (typeof transport !== "function" || typeof simulation !== "boolean") throw Error("Delivery disabled")
  const form = document.querySelector("#quote form")
  const button = document.querySelector("#send")
  const notice = document.querySelector("#receipt")
  const output = form.querySelector("output")
  const review = form.querySelector("#editBrief")
  const fields = [...form.querySelectorAll("input,select,textarea")]
  const snapshot = () => JSON.stringify(fields.map(f => f.value))
  const deliver = createDelivery("xkjbjlbz", (url, options) => {
    const {name, business, email, service, description, website, budget, targetDate} = JSON.parse(options.body)
    const message = [service, description, website && "Website: "+website,
      budget && "Budget: "+budget, targetDate && "Target date: "+targetDate].filter(Boolean).join("\n")
    return transport(url, {...options, body: JSON.stringify({name, business, email, message})})
  })
  let reviewed, locked = false, previous
  const announce = text => {
    notice.textContent = text
    notice.focus()
  }
  new MutationObserver(() => {
    reviewed = review.hidden ? null : snapshot()
    if (!locked) notice.textContent = ""
  }).observe(output, {childList:true})
  button.disabled = false
  button.onclick = async () => {
    if (locked || review.hidden) return
    if (document.querySelector("#fax").value || reviewed !== snapshot() || !form.checkValidity()) {
      announce("Check your details and preview the brief again.")
      return
    }
    if (previous === reviewed) {
      announce("This request was already attempted. Please check with Upcrest before trying again.")
      return
    }
    locked = true
    previous = reviewed
    form.inert = true
    button.disabled = true
    notice.textContent = simulation ? "Simulating submission…" : "Sending your enquiry…"
    const result = await deliver(form)
    form.inert = false
    if (result === "accepted") {
      form.reset()
      form.hidden = true
      announce(simulation ? "Simulation complete. No details were sent." :
        "Formspree acknowledged your enquiry. We review requests in the dashboard. No email confirmation is required.")
      return
    }
    locked = false
    button.disabled = false
    if (result === "rejected" || result === "limited" || result === "invalid") previous = null
    announce((simulation ? "Simulation only. " : "") + ({
      limited:"The form is temporarily unavailable. Keep a copy and try later.",
      rejected:"The form provider declined this request. Check the details before trying again.",
      invalid:"Check your details and preview again."
    }[result] || "Receipt is uncertain. Please do not resend. Use the contact in the privacy notice to check."))
  }
}
