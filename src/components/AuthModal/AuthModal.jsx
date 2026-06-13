import { useState } from "react";
import axios from "axios";
import { GoogleLogin } from "@react-oauth/google";
import { useTranslation } from "react-i18next";
import {
  X,
  Phone,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const API_URL = "http://localhost:5000/api/auth";

export default function AuthModal({ onClose = () => {}, setUser = () => {} }) {
  const { t } = useTranslation();

  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState(null);

  const showPopup = (type, message) => {
    setPopup({ type, message });
    setTimeout(() => setPopup(null), 2600);
  };

  const saveLogin = (data) => {
    if (!data?.token || !data?.user) {
      throw new Error("Invalid login response");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const redirectByRole = (user) => {
    if (user?.role === "admin") {
      window.location.href = "/admin-dashboard";
    } else {
      window.location.href = "/";
    }
  };

  const handlePhoneLogin = async () => {
    const cleanPhone = phone.trim();

    if (!/^[0-9]{10}$/.test(cleanPhone)) {
      showPopup("error", t("auth.phoneError"));
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post(`${API_URL}/phone`, {
        phone: cleanPhone,
      });

      saveLogin(res.data);
      showPopup("success", t("auth.loginSuccess"));

      setTimeout(() => {
        onClose();
        redirectByRole(res.data.user);
      }, 700);
    } catch (err) {
      showPopup(
        "error",
        err.response?.data?.message || err.message || t("auth.phoneFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async (credentialResponse) => {
    try {
      if (!credentialResponse?.credential) {
        showPopup("error", t("auth.missingCredential"));
        return;
      }

      setLoading(true);

      const res = await axios.post(`${API_URL}/google`, {
        token: credentialResponse.credential,
      });

      saveLogin(res.data);
      showPopup("success", t("auth.googleSuccess"));

      setTimeout(() => {
        onClose();
        redirectByRole(res.data.user);
      }, 700);
    } catch (err) {
      showPopup(
        "error",
        err.response?.data?.message || t("auth.googleFailed")
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#395886]/50 p-4 backdrop-blur-xl">
      <AnimatePresence>
        {popup && (
          <motion.div
            initial={{ opacity: 0, y: -30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.95 }}
            className="fixed top-5 z-[10000] w-[92%] max-w-sm"
          >
            <div className="flex items-center gap-3 rounded-2xl border border-white/70 bg-white px-4 py-3 shadow-[0_20px_60px_rgba(57,88,134,0.25)]">
              {popup.type === "success" ? (
                <CheckCircle2 className="shrink-0 text-green-600" size={22} />
              ) : (
                <AlertCircle className="shrink-0 text-red-600" size={22} />
              )}

              <p className="text-sm font-black text-[#395886]">
                {popup.message}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 35 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 35 }}
        transition={{ duration: 0.35, ease: "easeOut" }}
        className="relative w-full max-w-sm overflow-hidden rounded-[34px] border border-white/70 bg-white/90 p-6 shadow-[0_0_90px_rgba(99,142,203,0.42)] backdrop-blur-2xl"
      >
        <div className="pointer-events-none absolute -left-20 -top-20 h-56 w-56 rounded-full bg-[#8AAEE0]/55 blur-[90px]" />
        <div className="pointer-events-none absolute -bottom-20 -right-20 h-56 w-56 rounded-full bg-[#638ECB]/45 blur-[95px]" />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/85 via-[#D5DEEF]/35 to-[#395886]/10" />

        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 z-20 rounded-full border border-[#638ECB]/20 bg-white p-2 text-[#395886] shadow-md transition hover:scale-110 hover:bg-[#D5DEEF]"
        >
          <X size={18} />
        </button>

        <div className="relative z-10">
          <div className="mb-5 flex justify-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-[#395886] via-[#638ECB] to-[#8AAEE0] text-white shadow-[0_0_45px_rgba(99,142,203,0.55)]">
              <Sparkles size={28} />
            </div>
          </div>

          <h1 className="text-center text-3xl font-black text-[#395886]">
            {t("auth.continue")}
          </h1>

          <p className="mt-2 text-center text-sm font-semibold text-[#638ECB]">
            {t("auth.loginWith")}
          </p>

          <div className="mt-6">
            <label className="mb-2 block text-xs font-black uppercase tracking-wider text-[#395886]/70">
              {t("auth.phoneNumber")}
            </label>

            <div className="flex items-center gap-3 rounded-2xl border border-[#B1C9EF] bg-[#F0F3FA] px-4 py-3 shadow-sm transition-all duration-300 focus-within:border-[#638ECB] focus-within:ring-4 focus-within:ring-[#638ECB]/20">
              <Phone className="shrink-0 text-[#638ECB]" size={18} />

              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  const onlyNumbers = e.target.value.replace(/\D/g, "");
                  setPhone(onlyNumbers.slice(0, 10));
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !loading) {
                    handlePhoneLogin();
                  }
                }}
                placeholder={t("auth.phonePlaceholder")}
                maxLength={10}
                autoComplete="tel"
                className="w-full bg-transparent text-sm font-bold text-[#395886] caret-[#395886] outline-none placeholder:text-[#395886]/40"
              />
            </div>

            <button
              type="button"
              onClick={handlePhoneLogin}
              disabled={loading}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#395886] via-[#638ECB] to-[#8AAEE0] py-3 font-black text-white shadow-[0_0_35px_rgba(99,142,203,0.45)] transition hover:scale-[1.03] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  {t("auth.pleaseWait")}
                </>
              ) : (
                t("auth.continue")
              )}
            </button>
          </div>

          <div className="my-5 flex items-center gap-3 text-xs font-black text-[#638ECB]">
            <div className="h-px flex-1 bg-[#638ECB]/20" />
            {t("auth.or")}
            <div className="h-px flex-1 bg-[#638ECB]/20" />
          </div>

          <div className="rounded-2xl border border-[#B1C9EF] bg-white p-2 shadow-[0_0_22px_rgba(99,142,203,0.2)]">
            <GoogleLogin
              onSuccess={handleGoogleLogin}
              onError={() => showPopup("error", t("auth.googleFailed"))}
              useOneTap={false}
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
}