import { useEffect } from "react";
import { useNavigate } from "react-router";

export function RedirectToPhilosophy() {
  const navigate = useNavigate();
  
  useEffect(() => {
    navigate("/philosophy", { replace: true });
  }, [navigate]);
  
  return null;
}
