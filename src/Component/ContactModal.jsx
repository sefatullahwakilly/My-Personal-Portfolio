
import emailjs from "@emailjs/browser";
import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

import { CheckCircle2, Mail, MessageSquare, Send, User, X } from "lucide-react";
import { useLocation } from "react-router-dom";

const ContactModal = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  const nameInputRef = useRef(null);
  const location = useLocation();

  const pageColors = {
    "/": "bg-black",
    "/Services": "bg-cyan-100",
    "/About": "bg-cyan-700",
    "/Projects": "bg-gray-100",
    "/Skills": "bg-slate-50",
    "/Contact": "bg-yellow-50",
    "/Pages/WebDev": "bg-cyan-800",
    "/Pages/WebDesign": "bg-cyan-800"
  };

  const navbarColor = pageColors[location.pathname] || "bg-white";

  const [formData, setFormData] = useState({
    from_name: "",
    from_email: "",
    subject: "",
    message: "",
  });

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Close modal
  const closeModal = useCallback(() => {
    if (loading) return;

    setIsOpen(false);
    setStatus("");
  }, [loading]);

  // Handle Escape key, page scrolling, and initial focus
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleEscape = (e) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };

    document.addEventListener("keydown", handleEscape);

    const focusTimer = requestAnimationFrame(() => {
      nameInputRef.current?.focus();
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleEscape);
      cancelAnimationFrame(focusTimer);
    };
  }, [isOpen, closeModal]);

  // Send email through EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setStatus("");

    // Read EmailJS credentials from environment variables
    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

    // Check whether all EmailJS credentials exist
    if (!serviceId || !templateId || !publicKey) {
      console.error("EmailJS configuration is incomplete:", {
        serviceIdExists: Boolean(serviceId),
        templateIdExists: Boolean(templateId),
        publicKeyExists: Boolean(publicKey),
      });

      setStatus("error");
      return;
    }

    setLoading(true);

    // Prepare form data for the EmailJS template
    const templateParams = {
      from_name: formData.from_name.trim(),
      from_email: formData.from_email.trim(),
      subject: formData.subject.trim(),
      message: formData.message.trim(),
    };

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        templateParams,
        { publicKey },
      );

      console.info("EmailJS message accepted:", {
        status: response.status,
        text: response.text,
      });

      // Show success message
      setStatus("success");

      // Clear the form
      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
      // Display detailed error in browser console
      console.error("EmailJS sending failed:", {
        status: error?.status,
        text: error?.text,
        message: error?.message,
      });

      setStatus("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* Open Modal Button */}
      <button
        type="button"
        onClick={() => {
          setStatus("");
          setIsOpen(true);
        }}
        className={`inline-flex items-center h-11 w-48 content-center gap-2 rounded-xl
        ${navbarColor} px-7 py-1 font-semibold text-white
        hover:bg-cyan-600 hover:shadow-lg hover:shadow-cyan-500/20
        transition-all duration-300 text-nowrap`}
      >
        Contact Me
        <Send size={17} />
      </button>

      {/* Contact Modal - Rendered directly inside document.body */}
      {isOpen &&
        createPortal(
          <div
            className="fixed inset-0 z-[999999] flex items-center
            justify-center bg-slate-950/80 backdrop-blur-md
            p-3 sm:p-5"
            onMouseDown={(e) => {
              if (e.target === e.currentTarget) {
                closeModal();
              }
            }}
          >
            {/* Modal Content */}
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="contact-modal-title"
              className="relative w-full max-w-xl max-h-[90dvh]
              overflow-y-auto overscroll-contain rounded-2xl
              border border-cyan-400/20 bg-transparent
              p-5 sm:p-8 shadow-2xl shadow-cyan-950/40
              animate-in fade-in zoom-in-95 duration-300"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={closeModal}
                disabled={loading}
                aria-label="Close contact form"
                className="absolute right-4 top-4 rounded-full
                p-2 text-slate-400 hover:bg-cyan-400/10
                hover:text-cyan-400 transition disabled:opacity-50"
              >
                <X size={22} />
              </button>

              {/* Heading */}
              <div className="mb-7 pr-8">
                <div
                  className="mb-4 flex h-12 w-12 items-center
                  justify-center rounded-xl bg-cyan-400/10
                  text-cyan-400"
                >
                  <Mail size={25} />
                </div>

                <h2
                  id="contact-modal-title"
                  className="text-2xl sm:text-3xl font-bold text-white"
                >
                  Let's work together
                  <span className="text-cyan-400">.</span>
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Have an interesting project or idea? Send me a message. I'd
                  love to hear from you.
                </p>
              </div>

              {/* Success Message */}
              {status === "success" ? (
                <div className="py-10 text-center">
                  <CheckCircle2
                    size={55}
                    className="mx-auto mb-4 text-cyan-400"
                  />

                  <h3 className="text-2xl font-bold text-white">
                    Message Sent!
                  </h3>

                  <p className="mt-2 text-slate-400">
                    Thank you for contacting me. I'll get back to you soon.
                  </p>

                  <button
                    type="button"
                    onClick={closeModal}
                    className="mt-6 rounded-lg bg-cyan-600
                    px-6 py-3 font-semibold text-white
                    hover:bg-cyan-500 transition"
                  >
                    Close
                  </button>
                </div>
              ) : (
                /* Contact Form */
                <form onSubmit={handleSubmit} className="space-y-5">
                  {/* Name */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Your Name
                    </label>

                    <div className="relative">
                      <User
                        className="absolute left-4 top-1/2
                        -translate-y-1/2 text-cyan-400"
                        size={18}
                      />

                      <input
                        ref={nameInputRef}
                        id="contact-name"
                        type="text"
                        name="from_name"
                        value={formData.from_name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        className="w-full rounded-xl border border-slate-700
                        bg-slate-900/70 py-3 pl-12 pr-4 text-white
                        outline-none transition focus:border-cyan-400
                        focus:ring-2 focus:ring-cyan-400/10"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        className="absolute left-4 top-1/2
                        -translate-y-1/2 text-cyan-400"
                        size={18}
                      />

                      <input
                        id="contact-email"
                        type="email"
                        name="from_email"
                        value={formData.from_email}
                        onChange={handleChange}
                        placeholder="example@email.com"
                        autoComplete="email"
                        required
                        maxLength={254}
                        className="w-full rounded-xl border border-slate-700
                        bg-slate-900/70 py-3 pl-12 pr-4 text-white
                        outline-none transition focus:border-cyan-400
                        focus:ring-2 focus:ring-cyan-400/10"
                      />
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Subject
                    </label>

                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      placeholder="What would you like to discuss?"
                      required
                      maxLength={150}
                      className="w-full rounded-xl border border-slate-700
                      bg-slate-900/70 px-4 py-3 text-white
                      outline-none transition focus:border-cyan-400
                      focus:ring-2 focus:ring-cyan-400/10"
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-medium text-slate-300"
                    >
                      Your Message
                    </label>

                    <div className="relative">
                      <MessageSquare
                        className="absolute left-4 top-4 text-cyan-400"
                        size={18}
                      />

                      <textarea
                        id="contact-message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project..."
                        required
                        minLength={10}
                        maxLength={3000}
                        rows={5}
                        className="w-full resize-none rounded-xl
                        border border-slate-700 bg-slate-900/70
                        py-3 pl-12 pr-4 text-white outline-none
                        transition focus:border-cyan-400
                        focus:ring-2 focus:ring-cyan-400/10"
                      />
                    </div>
                  </div>

                  {/* Error */}
                  {status === "error" && (
                    <p role="alert" className="text-sm text-red-400">
                      Sorry, your message could not be sent. Please try again
                      later.
                    </p>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center
                    gap-3 rounded-xl bg-cyan-600 px-6 py-4
                    font-semibold text-white transition-all
                    hover:bg-cyan-500 hover:shadow-lg
                    hover:shadow-cyan-500/20
                    disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span
                          className="h-5 w-5 animate-spin rounded-full
                          border-2 border-white/30 border-t-white"
                        />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs text-slate-500">
                    Your information will only be used to respond to your
                    message.
                  </p>
                </form>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
};

export default ContactModal;
