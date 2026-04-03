import { lazy } from "react";
import { Route, Routes } from "react-router-dom";
const StateComponent = lazy(() => import("../../../examples/State"));
const Home = lazy(() => import("../../../examples/Home"));
const EffectComponent = lazy(() => import("../../../examples/Effect"));
const RefComponent = lazy(() => import("../../../examples/Ref"));
const MemoComponent = lazy(() => import("../../../examples/Memo"));
const CollBackComponent = lazy(() => import("../../../examples/Collback"));
const ContextComponent = lazy(() => import("../../../examples/Context"));
// const ThemeProvider = lazy(() => import("../../../examples/ThemeContext"));
const Users = lazy(() => import("../../page/Users"));

export const AppRouter = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/state" element={<StateComponent />} />
      <Route path="/effect" element={<EffectComponent />} />
      <Route path="/ref" element={<RefComponent />} />
      <Route path="/memo" element={<MemoComponent />} />
      <Route path="/collback" element={<CollBackComponent />} />
      <Route path="/context" element={<ContextComponent />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
};
