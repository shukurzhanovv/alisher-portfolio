import { useState, FormEvent } from "react";
import { Mail, Send, Check, X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ContactMessage } from "../types";

interface ContactModalProps {
  currentTheme: {
    primary: string;
    tertiary: string;
  };
  isOpen: boolean;
  onClose: () => void;
}

export default function ContactModal({ currentTheme, isOpen, onClose }: ContactModalProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  
  // States
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const validate = () => {
    const activeErrors: { [key: string]: string } = {};
    if (!name.trim()) activeErrors.name = "Ism va familiyangizni kiriting";
    if (!email.trim()) {
      activeErrors.email = "Emailingizni yozib qoldiring";
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      activeErrors.email = "Email manzili noto'g'ri shakllantirilgan";
    }
    if (!subject.trim()) activeErrors.subject = "Xabar mavzusini aniqlashtiring";
    if (!message.trim()) activeErrors.message = "Suhbatingiz mazmunini yozing";
    
    setErrors(activeErrors);
    return Object.keys(activeErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsLoading(true);

    // Simulate database post/sending delay
    setTimeout(() => {
      // Create new message structure
      const newMsg: ContactMessage = {
        id: "msg-" + Date.now(),
        name: name,
        email: email,
        subject: subject,
        message: message,
        timestamp: new Date().toISOString()
      };

      // Retrieve and populate local storage
      const existing = localStorage.getItem("portfolio_messages");
      let msgList: ContactMessage[] = [];
      if (existing) {
        try {
          msgList = JSON.parse(existing);
        } catch (e) {
          console.error(e);
        }
      }
      
      msgList.unshift(newMsg);
      localStorage.setItem("portfolio_messages", JSON.stringify(msgList));
      
      // Dispatch storage event to alert other components (like Navbar)
      window.dispatchEvent(new Event("storage"));

      setIsLoading(false);
      setIsSuccess(true);

      // Clean inputs
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");

      // Success modal cleanup
      setTimeout(() => {
        setIsSuccess(false);
        onClose();
      }, 2500);

    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.6 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 z-60 backdrop-blur-md"
          />

          {/* Modal layout Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 40 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 40 }}
            transition={{ type: "spring", duration: 0.4 }}
            className="fixed inset-x-4 max-w-lg mx-auto bg-surface-container border border-white/10 rounded-2xl overflow-hidden shadow-2xl z-70 top-10 md:top-20"
          >
            {/* Design accents */}
            <div
              className="absolute top-0 left-0 right-0 h-1.5"
              style={{
                background: `linear-gradient(90deg, ${currentTheme.primary}, ${currentTheme.tertiary})`,
              }}
            />

            {/* Title block */}
            <div className="p-6 pb-4 border-b border-white/[0.05] flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Mail size={18} style={{ color: currentTheme.tertiary }} />
                <h3 className="font-display font-bold text-base text-white tracking-wide uppercase">
                  Bog'lanish paneli
                </h3>
              </div>
              <button
                onClick={onClose}
                className="p-1 rounded-full hover:bg-white/[0.08] text-on-surface-variant hover:text-white cursor-pointer transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Form list area */}
            <div className="p-6 md:p-8">
              {isSuccess ? (
                /* Success Animated screen */
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="py-12 flex flex-col items-center text-center space-y-4"
                >
                  <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center animate-bounce">
                    <Check size={28} />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-display font-bold text-lg text-white">Xabar yetkazildi!</h4>
                    <p className="text-xs text-on-surface-variant max-w-xs leading-relaxed mx-auto">
                      Azamat sizning taklifingizni qabul qildi. Tez orada siz bilan bog'lanadi. Rahmat!
                    </p>
                  </div>
                </motion.div>
              ) : (
                /* Regular form input display */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Row Ism */}
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#bec6e0] uppercase mb-1.5">
                      Ism va Familiya
                    </label>
                    <input
                      type="text"
                      value={name}
                      placeholder="Masalan, Sherzodbek Alimov"
                      onChange={(e) => {
                        setName(e.target.value);
                        if (errors.name) setErrors({ ...errors, name: "" });
                      }}
                      className="w-full bg-surface-bg-dim border border-white/[0.08] focus:border-cyan-400 rounded-lg py-2.5 px-4 text-xs font-medium text-white placeholder-on-surface-variant/40 outline-none transition-all focus:shadow-[0_0_8px_rgba(6,182,212,0.15)]"
                    />
                    {errors.name && <span className="block text-[10px] text-red-400 mt-1">{errors.name}</span>}
                  </div>

                  {/* Row Email */}
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#bec6e0] uppercase mb-1.5">
                      Sizning Emailingiz
                    </label>
                    <input
                      type="email"
                      value={email}
                      placeholder="Misol: info@company.com"
                      onChange={(e) => {
                        setEmail(e.target.value);
                        if (errors.email) setErrors({ ...errors, email: "" });
                      }}
                      className="w-full bg-surface-bg-dim border border-white/[0.08] focus:border-cyan-400 rounded-lg py-2.5 px-4 text-xs font-medium text-white placeholder-on-surface-variant/40 outline-none transition-all focus:shadow-[0_0_8px_rgba(6,182,212,0.15)]"
                    />
                    {errors.email && <span className="block text-[10px] text-red-400 mt-1">{errors.email}</span>}
                  </div>

                  {/* Row Subject */}
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#bec6e0] uppercase mb-1.5">
                      Mavzu sarlavhasi
                    </label>
                    <input
                      type="text"
                      value={subject}
                      placeholder="Mavzu, masalan: Startup yoki Hamkorlik taklifi"
                      onChange={(e) => {
                        setSubject(e.target.value);
                        if (errors.subject) setErrors({ ...errors, subject: "" });
                      }}
                      className="w-full bg-surface-bg-dim border border-white/[0.08] focus:border-cyan-400 rounded-lg py-2.5 px-4 text-xs font-medium text-white placeholder-on-surface-variant/40 outline-none transition-all focus:shadow-[0_0_8px_rgba(6,182,212,0.15)]"
                    />
                    {errors.subject && <span className="block text-[10px] text-red-400 mt-1">{errors.subject}</span>}
                  </div>

                  {/* Row Message */}
                  <div>
                    <label className="block text-[10px] font-mono tracking-widest text-[#bec6e0] uppercase mb-1.5">
                      Suhbat xati (Xabar)
                    </label>
                    <textarea
                      rows={4}
                      value={message}
                      placeholder="Xatingizni bu yerga to'liq yozing..."
                      onChange={(e) => {
                        setMessage(e.target.value);
                        if (errors.message) setErrors({ ...errors, message: "" });
                      }}
                      className="w-full bg-surface-bg-dim border border-white/[0.08] focus:border-cyan-400 rounded-lg py-2.5 px-4 text-xs font-medium text-white placeholder-on-surface-variant/40 outline-none transition-all focus:shadow-[0_0_8px_rgba(6,182,212,0.15)] resize-none"
                    />
                    {errors.message && <span className="block text-[10px] text-red-400 mt-1">{errors.message}</span>}
                  </div>

                  {/* Submit buttons row */}
                  <div className="pt-2 flex items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={onClose}
                      className="py-2.5 px-4 rounded-lg hover:bg-white/[0.05] text-xs font-semibold text-on-surface transition-colors cursor-pointer"
                    >
                      Bekor qilish
                    </button>
                    
                    <button
                      type="submit"
                      disabled={isLoading}
                      className="py-2.5 px-5 rounded-lg text-xs font-semibold text-white cursor-pointer active:scale-95 transition-all flex items-center gap-2 "
                      style={{
                        background: `linear-gradient(135deg, ${currentTheme.primary}, ${currentTheme.tertiary})`,
                        opacity: isLoading ? 0.7 : 1
                      }}
                    >
                      {isLoading ? (
                        <>
                          <div className="w-3.5 h-3.5 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                          <span>Yuborilmoqda...</span>
                        </>
                      ) : (
                        <>
                          <Send size={12} />
                          <span>Xabarni yuborish</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
