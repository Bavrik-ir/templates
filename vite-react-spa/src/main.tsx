import { createRoot } from "react-dom/client";
import mark from "./bavrik-mark.svg";
import lightMark from "./bavrik-mark-light.svg";
import "./style.css";

createRoot(document.getElementById("root")!).render(
  <main>
    <picture>
      <source media="(prefers-color-scheme: dark)" srcSet={lightMark} />
      <img src={mark} alt="باوریک" width="64" height="64" />
    </picture>
    <h1>تمپلیت React باوریک</h1>
    <p>این صفحه رو تو <code dir="ltr">src/main.tsx</code> ویرایش کن.</p>
    <a href="https://github.com/Bavrik-ir/templates/tree/main/vite-react-spa">راهنمای اجرا و دیپلوی</a>
  </main>,
);
