import { useEffect, useState } from "react";
import { isBirthday, msUntilBirthday } from "../lib/birthday";

export function useBirthday() {
  const [state, setState] = useState(() => ({ birthday: isBirthday(), ms: msUntilBirthday() }));
  useEffect(() => {
    const id = setInterval(() => setState({ birthday: isBirthday(), ms: msUntilBirthday() }), 1000);
    return () => clearInterval(id);
  }, []);
  return state;
}
