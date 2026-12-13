"use strict"
const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
function menu(open) {
  if (!open && !$("#links").classList.contains("open")) return
  $("#links").classList.toggle("open", open)
  $("#menu").setAttribute("aria-expanded", open)
  $("#menu").textContent = open ? "×" : "☰"
  if (open) $("#links a").focus()
}
$("#menu").onclick = () => menu(!$("#links").classList.contains("open"))
document.addEventListener("click", (e) => {
  if (!e.target.closest("#menu, #links") || e.target.closest("#links a")) menu(false)
})
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("#links").classList.contains("open")) {
    menu(false)
    $("#menu").focus()
  }
})
$("#privacy").onclick = () => {
  all("#faq details").at(-1).open = true
}

function showDemo() {
  const active = all(".panel article").find((item) => "#" + item.id === location.hash)
  if (!active) return
  all(".panel article").forEach((item) => {
    item.hidden = item !== active
  })
  all(".choices a").forEach((a) => {
    if (a.hash === location.hash && a.pathname === location.pathname) a.setAttribute("aria-current", "true")
    else a.removeAttribute("aria-current")
  })
  active.tabIndex = -1
  active.focus({ preventScroll: true })
  $(".panel").scrollIntoView({ block: "start" })
}
window.addEventListener("hashchange", showDemo)
all(".choices a").forEach(a => a.addEventListener("click", () => { if (a.hash && a.pathname === location.pathname && a.hash === location.hash) showDemo() }))
$(".choices a").setAttribute("aria-current", "true")
showDemo()

// Only fixed fictional values enter these tables.
function table(headers, rows) {
  return (
    "<table><thead><tr>" +
    headers.map((h) => "<th>" + h + "</th>").join("") +
    "</tr></thead><tbody>" +
    rows.map((row) => "<tr>" + row.map((value) => "<td>" + value + "</td>").join("") + "</tr>").join("") +
    "</tbody></table>"
  )
}
let orders, ledger
function insert(order) {
  if (ledger.has(order.id)) return false
  ledger.set(order.id, order)
  return true
}
function reconcile(message) {
  const missing = orders.length - ledger.size
  const total = [...ledger.values()].reduce((sum, sale) => sum + sale.price, 0)
  $("#feed").innerHTML = table(
    ["Shop ID", "Sale", "Ledger"],
    orders
      .slice()
      .reverse()
      .map((order) => [order.id, "€" + order.price, ledger.has(order.id) ? "Recorded" : "Missing"]),
  )
  $("#result").textContent = message + " · " + missing + " missing · €" + total + " recorded"
  $("#recover").disabled = !missing
  $("#sale").disabled = orders.length >= 8
}
function resetSales() {
  orders = [54, 38, 90].map((price, i) => ({ id: 410 + i, price }))
  ledger = new Map()
  insert(orders[0])
  insert(orders[2])
  reconcile("Order 411 missed its import")
}
$("#sale").onclick = () => {
  const order = { id: 410 + orders.length, price: 25 + orders.length * 4 }
  orders.push(order)
  insert(order)
  reconcile(orders.length === 8 ? "Sample full. Reset to start again" : "Recorded sale " + order.id)
}
$("#repeat").onclick = () => reconcile(insert(orders.at(-1)) ? "Added" : "Duplicate blocked")
$("#recover").onclick = () => reconcile("Recovered " + orders.filter(insert).length + " order(s)")
$("#sales .reset").onclick = resetSales
resetSales()

const raw = [
  [32, "cork", "€50"],
  [31, "DUBLIN", "30.00"],
  [32, "Cork ", "50"],
  [33, "dublin", "€25"],
  [34, "Cork", ""],
]
function resetSheet() {
  $("#rows").innerHTML = table(["ID", "Branch", "Amount"], raw)
  $("#report").textContent = ""
  $("#clean").disabled = false
}
$("#clean").onclick = () => {
  const seen = new Set(),
    clean = [],
    review = []
  let duplicates = 0,
    total = 0
  for (const [id, label, amount] of raw) {
    const value = Number(amount.replace("€", ""))
    if (!amount.trim() || !Number.isFinite(value)) {
      review.push(id)
      continue
    }
    if (seen.has(id)) {
      duplicates++
      continue
    }
    seen.add(id)
    total += value
    const branch = label.trim().toLowerCase()
    clean.push([id, branch[0].toUpperCase() + branch.slice(1), "€" + value.toFixed(2)])
  }
  $("#rows").innerHTML = table(
    ["ID", "Branch", "Amount"],
    clean.sort((a, b) => a[0] - b[0]),
  )
  $("#report").textContent =
    clean.length +
    " sales · €" +
    total +
    " total · " +
    duplicates +
    " duplicate removed · Check missing amount on ID " +
    review.join(", ")
  $("#clean").disabled = true
}
$("#sheet .reset").onclick = resetSheet
resetSheet()

function compare(after) {
  $(".sample").classList.toggle("old", !after)
  $("#before").setAttribute("aria-pressed", !after)
  $("#after").setAttribute("aria-pressed", after)
  $(".sample h3").textContent = after ? "A good cut takes time." : "Welcome to our website"
  $(".sample p").textContent = after
    ? "Dublin 8 · Classic cut · €28 · 30 min"
    : "We offer a range of services. Visit our main page for more information."
  $(".sample a").textContent = after ? "Choose a time →" : "More information"
  $(".sample a").href = "concepts.html#barber" + (after ? "-plan" : "")
  $("#reason").textContent = after
    ? "A visible price, duration and direct route to available slots remove guesswork."
    : "The vague link takes visitors to another homepage before they can find a price or a time."
}
$("#before").onclick = () => compare(false)
$("#after").onclick = () => compare(true)

const form = $("form"),
  fields = all("form input, form select, form textarea")
const draft = $("output")
function clearPreview() {
  draft.textContent = ""
  $("#editBrief").hidden = true
  $("#example").disabled = fields.some((f) => f !== $("select") && f.value)
}
$("#example").onclick = () => {
  const values = ["Alex Reed", "Sample Studio", "alex@example.com", $("select").value || "Business automation",
    "We copy online orders into a spreadsheet. Can you flag missed orders and prevent duplicate entries?",
    "https://example.com", "€500–€750", new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10)]
  fields.forEach((field, i) => {
    field.value = values[i]
    validate(field)
  })
  clearPreview()
  $("select").focus()
}
$("#editBrief button").onclick = () => fields[0].focus()

function validate(field) {
  const value = field.value.trim()
  const date = new Date()
  const today = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
  let error = ""
  if (field.required && !value) error = "Please complete this field."
  else if (field.type === "email" && (field.validity.typeMismatch || !/@[^@]+\.[^@]+$/.test(value)))
    error = "Enter a complete email address."
  else if (field.type === "url" && value && (field.validity.typeMismatch || !/^https?:\/\/[^/]/i.test(value)))
    error = "Use a full http or https address."
  else if (field.type === "date" && (field.validity.badInput || (value && value < today)))
    error = "Choose today or a future date."
  else if (field.minLength > 0 && value.length < field.minLength)
    error = "Describe the issue in at least 10 characters."
  field.nextElementSibling.textContent = error
  field.setAttribute("aria-invalid", Boolean(error))
  return !error
}
fields.forEach((field, i) => {
  const message = document.createElement("small")
  message.id = "error" + i
  field.setAttribute("aria-describedby", message.id)
  field.after(message)
  field.oninput = () => {
    clearPreview()
    if (field.getAttribute("aria-invalid") === "true") validate(field)
  }
})
all("[data-service]").forEach(
  (a) =>
    (a.onclick = () => {
      $("select").selectedIndex = Number(a.dataset.service)
      $("select").dispatchEvent(new Event("input"))
    }),
)
form.onreset = () => {
  clearPreview()
  $("#example").disabled = false
  fields.forEach((field) => {
    field.removeAttribute("aria-invalid")
    field.nextElementSibling.textContent = ""
  })
}
form.onsubmit = (e) => {
  e.preventDefault()
  const errors = fields.filter((field) => !validate(field))
  if (errors.length) {
    clearPreview()
    draft.textContent = "Check the highlighted fields. Nothing was sent."
    errors[0].focus()
    return
  }
  draft.textContent =
    "Draft only · Nothing sent\n\n" +
    fields
      .filter((f) => f.value.trim())
      .map((f) => f.parentNode.firstChild.textContent.split(" (")[0] + ": " + f.value.trim())
      .join("\n")
  $("#editBrief").hidden = false
  draft.focus()
  draft.scrollIntoView({block: "center"})
}
$("form .primary").disabled = false

function followSection() {
  if (location.hash === "#data") $("#data").open = true
  const service = new URLSearchParams(location.search).get("brief")
  if (service && /^[1-8]$/.test(service) && location.hash === "#quote") {
    $("select").selectedIndex = Number(service)
    history.replaceState(null, "", location.pathname + "#quote")
  }
}
followSection()
window.addEventListener("hashchange", followSection)

 // Keep the main navigation aligned with the visible section.
const navLinks = all("header nav a")
const navSections = navLinks.map(a => a.hash ? $(a.hash) : a.pathname.endsWith("/services.html") ? $("#services") : a.pathname.endsWith("/demos.html") ? $("#work") : null).filter(Boolean)
function updateNavigation() {
  const offset = $("header").getBoundingClientRect().height + 32
  const current = navSections.filter(section => section.getBoundingClientRect().top <= offset).at(-1)
  navLinks.forEach(a => {
    if (current && (a.hash === "#" + current.id || ((current.id === "services" && a.pathname.endsWith("/services.html")) || (current.id === "work" && a.pathname.endsWith("/demos.html")))) && $("#quote").getBoundingClientRect().top > offset) a.setAttribute("aria-current", "location")
    else a.removeAttribute("aria-current")
  })
}
let navigationFrame = 0
window.addEventListener("scroll", () => {
  if (navigationFrame) return
  navigationFrame = requestAnimationFrame(() => {
    navigationFrame = 0
    updateNavigation()
  })
}, { passive: true })
window.addEventListener("resize", updateNavigation)
window.addEventListener("hashchange", updateNavigation)
updateNavigation()

 // Progressive enhancement: guide the existing fictional brief without changing its validation.
const stepGroups = [[3],[4,5],[6,7,0,1,2]]
const stepNames = ["Choose a service","Describe the problem","Project details"]
let briefStep = 0
const stepHeading = document.createElement("h3")
stepHeading.className = "wide"
stepHeading.tabIndex = -1
stepHeading.setAttribute("aria-live","polite")
const controls = document.createElement("div")
controls.className = "wide actions"
const back = document.createElement("button"), next = document.createElement("button")
back.type = next.type = "button"
back.textContent = "Back"
next.textContent = "Continue"
controls.append(back,next)
form.prepend(stepHeading)
const submitRow = $("form .primary").parentElement
submitRow.before(controls)
function renderBriefStep(focus = false) {
  stepHeading.textContent = "Step " + (briefStep+1) + " of 3 · " + stepNames[briefStep]
  fields.forEach((f,i) => { f.parentElement.hidden = !stepGroups[briefStep].includes(i) })
  back.hidden = briefStep === 0
  next.hidden = briefStep === 2
  submitRow.hidden = briefStep !== 2
  if (focus) stepHeading.focus()
}
next.onclick = () => {
  const invalid = stepGroups[briefStep].map(i=>fields[i]).filter(f=>!validate(f))
  if (invalid.length) { invalid[0].focus(); return }
  briefStep++; renderBriefStep(true)
}
back.onclick = () => { briefStep--; renderBriefStep(true) }
const originalSubmit = form.onsubmit
form.onsubmit = e => {
  e.preventDefault()
  if (briefStep < 2) { next.click(); return }
  const invalid = fields.find(f=>!validate(f))
  if (invalid) {
    briefStep = stepGroups.findIndex(g=>g.includes(fields.indexOf(invalid)))
    renderBriefStep()
  }
  originalSubmit(e)
}
form.addEventListener("reset",()=>{briefStep=0;renderBriefStep()})
$("#editBrief button").onclick = () => {clearPreview();briefStep=0;renderBriefStep(true)}
$("#example").addEventListener("click",()=>{briefStep=0;renderBriefStep(true)})
all("[data-service]").forEach(a=>a.addEventListener("click",()=>{briefStep=0;renderBriefStep()}))
renderBriefStep()
