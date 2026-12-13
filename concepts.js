document.querySelectorAll(".demo form").forEach((f) => {
  const i = Number(f.dataset.demo)

  const out = f.querySelector("output")
  f.onchange = () => (out.textContent = "")
  if (i === 1) {
    const [service, slot] = f.querySelectorAll("select")
    service.onchange = () => {
      slot.replaceChildren(
        ...[
          ["Tuesday · 10:00", "Wednesday · 14:30", "Friday · 16:00"],
          ["Wednesday · 11:00", "Friday · 15:00"],
          ["Thursday · 09:00", "Saturday · 12:00"],
        ][service.selectedIndex].map((time) => new Option(time, time)),
      )
    }
  }
  f.onsubmit = (e) => {
    e.preventDefault()
    const [a, b] = f.querySelectorAll("select"),
      u = a.selectedIndex,
      v = b.selectedIndex
    out.textContent = [
      b.value +
        " · " +
        a.value +
        ". " +
        [
          "List the rooms and the number of lights you want.",
          "Note your car model and where you park.",
          "Include the property age and date of your last inspection.",
        ][u] +
        " " +
        [
          "Mention any recent extensions.",
          "Mention shared access arrangements.",
          "Include your opening hours.",
        ][v],
      a.value +
        " · " +
        b.value +
        " · " +
        [30, 40, 50][u] +
        " min · €" +
        [28, 32, 40][u] +
        ". Preview only. No slot reserved.",
      ["Use a simple repeating border", "Create a layered habitat", "Soften the boundary"][u] +
        " with " +
        [
          ["lavender and gravel", "hardy geraniums and mulch", "ferns and evergreen sedges"],
          ["salvia and meadow flowers", "foxgloves and primroses", "native ferns and ivy"],
          ["a staggered beech hedge", "a mixed holly hedge", "a deep evergreen holly screen"],
        ][u][v] +
        ".",
    ][i]
  }
})
