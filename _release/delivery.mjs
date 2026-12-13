// Imported only by the local test build. The public review form has no delivery binding.
// Supply a fixed public form ID from the approved account, never from URL or user input.
export function createDelivery(formId, transport = fetch) {
  if (!/^[a-z0-9]{8,32}$/.test(formId || "")) throw new Error("Missing or invalid form ID")
  const endpoint = "https://formspree.io/f/" + formId
  let pending = false
  let accepted
  return async function deliver(form) {
    if (pending) return "pending"
    const inputs = [...form.querySelectorAll("input,select,textarea")]
    const keys = ["name", "business", "email", "service", "description", "website", "budget", "targetDate"]
    if (inputs.length !== keys.length || inputs.some(field =>
      !field.validity.valid || field.getAttribute("aria-invalid") === "true" ||
      (field.required && !field.value.trim())
    )) return "invalid"
    const body = JSON.stringify(Object.fromEntries(keys.map((key,i) => [key,inputs[i].value.trim()])))
    if (body === accepted) return "already-accepted"
    pending = true
    const controller = new AbortController()
    const timer = setTimeout(() => controller.abort(), 12000)
    try {
      const response = await transport(endpoint, {
        method: "POST", headers: {Accept:"application/json","Content-Type":"application/json"},
        credentials:"omit", redirect:"error", referrerPolicy:"no-referrer", cache:"no-store",
        signal:controller.signal, body
      })
      if (response.status === 429) return "limited"
      if (response.status >= 400 && response.status < 500) return "rejected"
      if (!response.ok || (await response.json()).ok !== true) return "unconfirmed"
      accepted = body
      return "accepted"
    } catch {
      return "unconfirmed"
    } finally {
      clearTimeout(timer)
      pending = false
    }
  }
}
