"use strict"
const $ = (selector) => document.querySelector(selector)
const all = (selector) => [...document.querySelectorAll(selector)]
const drawer = $("#drawer")
const menu = $("#menu")
$("#drawer nav").append(...all("#links a").map((link) => link.cloneNode(true)))
menu.onclick = () => {
  drawer.showModal()
  menu.setAttribute("aria-expanded", "true")
}
drawer.querySelector("button").onclick = () => drawer.close()
drawer.onclick = (e) => {
  if (e.target.closest("a") || (e.target === drawer && e.clientX < drawer.getBoundingClientRect().left))
    drawer.close()
}
drawer.onclose = () => menu.setAttribute("aria-expanded", "false")
matchMedia("(min-width:821px)").onchange = (e) => {
  if (e.matches) drawer.close()
}
window.addEventListener("pagehide", () => drawer.close())
if ($("#data")) {
  const revealPrivacy = () => {
    if (location.hash === "#data") $("#data").open = true
  }
  revealPrivacy()
  window.addEventListener("hashchange", revealPrivacy)
}
if ($(".hero")) {
  const routes = {
    quote: "brief",
    sales: "demo-sales",
    sheet: "demo-sheet",
    compare: "demo-compare",
    services: "services",
    work: "demos",
    faq: "faq",
    process: "process",
    data: "faq",
  }
  const hash = location.hash.slice(1)
  if (Object.hasOwn(routes, hash))
    location.replace(routes[hash] + ".html" + location.search + (hash === "data" ? "#data" : ""))
}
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
if ($("#sales")) {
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
}
if ($("#sheet")) {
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
}
if ($("#compare")) {
  function compare(after) {
    $(".sample").classList.toggle("old", !after)
    $("#before").setAttribute("aria-pressed", !after)
    $("#after").setAttribute("aria-pressed", after)
    $(".sample .minor").textContent = after ? "A good cut takes time." : "Welcome to our website"
    $(".sample p").textContent = after
      ? "Dublin 8 · Classic cut · €28 · 30 min"
      : "We offer a range of services. Visit our main page for more information."
    $(".sample a").textContent = after ? "Choose a time →" : "More information"
    $(".sample a").href = "barber.html#barber" + (after ? "-plan" : "")
    $("#reason").textContent = after
      ? "A visible price, duration and direct route to available slots remove guesswork."
      : "The vague link takes visitors to another homepage before they can find a price or a time."
  }
  $("#before").onclick = () => compare(false)
  $("#after").onclick = () => compare(true)
}
if ($("#quote")) {
  const form = $("form"),
    fields = all("form input, form select, form textarea")
  const draft = $("output")
  function clearPreview() {
    draft.textContent = ""
    $("#editBrief").hidden = true
    $("#example").disabled = fields.some((f) => f !== $("select") && f.value)
  }
  $("#example").onclick = () => {
    const values = [
      "Alex Reed",
      "Sample Studio",
      "alex@example.com",
      $("select").value || "Business automation",
      "We copy online orders into a spreadsheet. Can you flag missed orders and prevent duplicate entries?",
      "https://example.com",
      "€500–€750",
      new Date(Date.now() + 30 * 86400000).toISOString().slice(0, 10),
    ]
    fields.forEach((field, i) => {
      field.value = values[i]
      validate(field)
    })
    clearPreview()
    $("select").focus()
  }

  function validate(field) {
    const value = field.value.trim()
    const date = new Date()
    const today = new Date(date.getTime() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 10)
    let error = ""
    if (field.required && !value) {
      if (field.tagName === "SELECT") error = "Choose a service or select “Help me decide”."
      else if (field.tagName === "TEXTAREA") error = "Describe the problem in at least 10 characters."
      else error = field.type === "email" ? "Enter a sample email address." : "Enter a fictional name."
    }
    else if (field.type === "email" && (field.validity.typeMismatch || !/@[^@]+\.[^@]+$/.test(value)))
      error = "Enter a complete email address."
    else if (
      field.type === "url" &&
      value &&
      (field.validity.typeMismatch || !/^https?:\/\/[^/]/i.test(value))
    )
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
    message.setAttribute("aria-live", "polite")
    field.setAttribute("aria-describedby", message.id)
    field.after(message)
    field.oninput = () => {
      clearPreview()
      if (field.getAttribute("aria-invalid") === "true") validate(field)
    }
  })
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
    draft.scrollIntoView({ block: "center" })
  }
  $("form .primary").disabled = false
  const stepGroups = [[3], [4, 5], [0, 1, 2, 6, 7]]
  const stepNames = ["Choose a service", "Describe the problem", "Project details"]
  let briefStep = 0
  const stepHeading = document.createElement("h2")
  stepHeading.className = "wide"
  stepHeading.tabIndex = -1
  stepHeading.setAttribute("aria-live", "polite")
  const controls = document.createElement("div")
  controls.className = "wide actions"
  const back = document.createElement("button"),
    next = document.createElement("button")
  back.type = next.type = "button"
  back.textContent = "Back"
  next.textContent = "Continue →"
  controls.append(back, next)
  form.prepend(stepHeading)
  const submitRow = $("form .primary").parentElement
  submitRow.before(controls)
  const service = new URLSearchParams(location.search).get("brief")
  if (/^[1-9]$/.test(service)) fields[3].selectedIndex = Number(service)
  const progress = document.createElement("progress")
  progress.max = 3
  progress.className = "wide"
  progress.setAttribute("aria-label", "Brief progress")
  stepHeading.after(progress)
  next.className = "primary"
  const preview = form.onsubmit
  function render(step, focus = true) {
    briefStep = step
    clearPreview()
    stepHeading.textContent = "Step " + (step + 1) + " of 3 · " + stepNames[step]
    progress.value = step + 1
    progress.setAttribute("aria-valuetext", stepHeading.textContent)
    fields.forEach((f, i) => {
      f.parentElement.hidden = !stepGroups[step].includes(i)
    })
    back.hidden = step === 0
    next.hidden = step === 2
    submitRow.hidden = step !== 2
    $(".example").hidden = step !== 0
    if (focus) {
      stepHeading.focus({ preventScroll: true })
      stepHeading.scrollIntoView({ block: "nearest" })
    }
  }
  // Invalidate prior step entries after clearing without storing form values.
  let revision = 0
  function move(step, replace = false) {
    history[replace ? "replaceState" : "pushState"](
      { step, revision },
      "",
      location.pathname + location.search + "#step-" + (step + 1),
    )
    render(step)
  }
  next.onclick = () => {
    const invalid = stepGroups[briefStep].map((i) => fields[i]).filter((f) => !validate(f))
    if (invalid.length) return invalid[0].focus()
    if (briefStep < 2) move(briefStep + 1)
  }
  back.onclick = () => history.back()
  form.onsubmit = (e) => {
    e.preventDefault()
    if (briefStep < 2) return next.click()
    const [invalid] = fields.filter((f) => !validate(f))
    if (invalid) {
      const step = stepGroups.findIndex((g) => g.includes(fields.indexOf(invalid)))
      if (step !== briefStep) move(step, true)
      invalid.focus()
      return
    }
    preview(e)
  }
  form.addEventListener("reset", () => {
    revision++
    move(0, true)
    $("#example").disabled = false
  })
  $("#editBrief button").onclick = () => move(0, true)
  $("#example").addEventListener("click", () => fields[3].focus())
  window.addEventListener("popstate", ({ state }) => {
    // A skip link is a focus change, not a wizard reset.
    if (!state && location.hash === "#main") {
      history.replaceState({ step: briefStep, revision }, "", location.href)
      return
    }
    if (state?.revision !== revision) return move(0, true)
    // Forward must respect the same prerequisites as Continue after edits.
    for (let i = 0; i < state.step; i++) {
      if (stepGroups[i].some((index) => !validate(fields[index]))) return move(i, true)
    }
    render(state.step)
  })
  history.replaceState({ step: 0, revision }, "", location.pathname + location.search + (location.hash === "#main" ? "#main" : ""))
  render(0, false)
}
