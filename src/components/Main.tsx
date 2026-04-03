import { Suspense } from "react";
import { AppNav } from "./AppNav";
import { AppRouter } from "../system/Router/AppRouter";
import UseRedux from "../redux/store/store";

export default function Main() {
  return (
    <main>
      <div className="main">
        <AppNav />
        <UseRedux>
          <Suspense fallback={<div>Завантаження...</div>}>
            <AppRouter />
          </Suspense>
        </UseRedux>
      </div>
    </main>
  );
}
