import { useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export default function Checkout() {
  const [address, setAddress] = useState("");
  async function placeOrder(userId: string) {
    await supabase.from("orders").insert({ user_id: userId, shipping_address: address, pincode: "000000", payment_last4: "0000" });
    const { data } = await supabase.from("leads").select("email, whatsapp, city").eq("source", "checkout");
    const avatar = supabase.storage.from("avatars").getPublicUrl(`${userId}/me.png`);
    return { data, avatar };
  }
  return <button onClick={() => placeOrder("fake-user")}>Place order</button>;
}
