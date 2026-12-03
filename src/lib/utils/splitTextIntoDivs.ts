export const splitTextIntoDivs = (str?: string, animateClass: string = "is-zoomInDown", brIdentifier: string = "") => {
  return str
    ?.split("")
    ?.map((letter, index) => {
      if (letter === " ") return "&nbsp;";
      if (letter === brIdentifier) return "<span class='split-line-break'></span>";
      return `<div class="${animateClass}" data-waypoint-target data-letter-index="${index}">
        <span class="split-letter-inner">${letter}</span>
      </div>`;
    })
    ?.join("");
};
