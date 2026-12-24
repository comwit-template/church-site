/** '글자 크게' 설정. 이 브라우저에만 남는다. */
const KEY = "church-text-size";

/** 첫 그림 전에 실행해 큰 글자로 바뀌며 흔들리지 않게 한다. */
export const TEXT_SIZE_SCRIPT = `try{if(localStorage.getItem("${KEY}")==="large")document.documentElement.dataset.text="large"}catch{}`;

export const isLargeText = () => document.documentElement.dataset.text === "large";

export function setLargeText(large: boolean) {
  if (large) document.documentElement.dataset.text = "large";
  else delete document.documentElement.dataset.text;
  try {
    localStorage.setItem(KEY, large ? "large" : "normal");
  } catch {
    // 저장이 막힌 창에서는 이 화면에서만 커진다.
  }
}
