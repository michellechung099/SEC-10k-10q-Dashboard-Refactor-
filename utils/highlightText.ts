export const highlightSelectedText = (frameId: string) => {
  const frame = document.getElementById(frameId) as HTMLIFrameElement;
  const frameDocument = frame.contentDocument || frame.contentWindow?.document;

  if (frameDocument) {
    const styleElement = frameDocument.createElement("style");
    styleElement.textContent = `::selection { background-color: yellow; }`;
    frameDocument.head.appendChild(styleElement);
  }
};
