// Kullanıcı işletim sisteminde "hareketi azalt" tercihini açtıysa
// framer-motion animasyonlarını atla (öğeler doğrudan son hâlinde görünür).
// Her ada (island) bu modülü içe aktarır; framer-motion tek örnek olduğu için ayar globaldir.
import { MotionGlobalConfig } from "framer-motion";

if (typeof window !== "undefined" && window.matchMedia) {
  const query = window.matchMedia("(prefers-reduced-motion: reduce)");
  const apply = () => {
    MotionGlobalConfig.skipAnimations = query.matches;
  };
  apply();
  query.addEventListener?.("change", apply);
}
