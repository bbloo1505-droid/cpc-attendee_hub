const EVENT_LINKS = {
  nomination: "https://cpc-nomination-hub.vercel.app/",
  timetable: "#",
  guidelines: "#",
};

function applyEventLinks() {
  const linkElements = document.querySelectorAll("[data-link-key]");

  linkElements.forEach((element) => {
    const key = element.getAttribute("data-link-key");
    const href = EVENT_LINKS[key] || "#";
    element.setAttribute("href", href);

    if (href === "#") {
      element.setAttribute("aria-disabled", "true");
      element.title = "Link coming soon";
    } else {
      element.removeAttribute("aria-disabled");
      element.title = "";
      element.setAttribute("target", "_blank");
      element.setAttribute("rel", "noopener noreferrer");
    }
  });
}

applyEventLinks();
