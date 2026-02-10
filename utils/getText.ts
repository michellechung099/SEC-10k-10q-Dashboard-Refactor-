export const getSelectedText = (frameId: string) => {
  const frame = document.getElementById(frameId) as HTMLIFrameElement;
  const frameWindow = frame && frame.contentWindow;
  const frameDocument = frameWindow && frameWindow.document;

  if (frameDocument) {
    // returns a Selection object representing range of text selected by the user
    if (frameDocument.getSelection) {
      // Most browsers
      // return a string representation of Selection object
      return String(frameDocument.getSelection());
    } else if (frameWindow.getSelection) {
      // Safari 3, legacy browser support
      return String(frameWindow.getSelection());
    }
  }

  return "";
};
