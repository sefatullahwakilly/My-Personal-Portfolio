
// import emailjs from "@emailjs/browser";
// import { useCallback, useEffect, useRef, useState } from "react";
// import { createPortal } from "react-dom";

// import { CheckCircle2, Mail, MessageSquare, Send, User, X } from "lucide-react";
// import { useLocation } from "react-router-dom";

// const ContactModal = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [status, setStatus] = useState("");

//   const nameInputRef = useRef(null);
//   const location = useLocation();

//   const pageColors = {
//     "/": "bg-black",
//     "/Services": "bg-cyan-100",
//     "/About": "bg-cyan-800",
//     "/Projects": "bg-gray-100",
//     "/Skills": "bg-slate-50",
//     "/Contact": "bg-yellow-50",
//     "/Pages/WebDev": "bg-cyan-800",
//     "/Pages/WebDesign": "bg-cyan-800"
//   };

//   const navbarColor = pageColors[location.pathname] || "bg-white";

//   const [formData, setFormData] = useState({
//     from_name: "",
//     from_email: "",
//     subject: "",
//     message: "",
//   });

//   // Handle input changes
//   const handleChange = (e) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   // Close modal
//   const closeModal = useCallback(() => {
//     if (loading) return;

//     setIsOpen(false);
//     setStatus("");
//   }, [loading]);

//   // Handle Escape key, page scrolling, and initial focus
//   useEffect(() => {
//     if (!isOpen) return;

//     const previousOverflow = document.body.style.overflow;
//     document.body.style.overflow = "hidden";

//     const handleEscape = (e) => {
//       if (e.key === "Escape") {
//         closeModal();
//       }
//     };

//     document.addEventListener("keydown", handleEscape);

//     const focusTimer = requestAnimationFrame(() => {
//       nameInputRef.current?.focus();
//     });

//     return () => {
//       document.body.style.overflow = previousOverflow;
//       document.removeEventListener("keydown", handleEscape);
//       cancelAnimationFrame(focusTimer);
//     };
//   }, [isOpen, closeModal]);

//   // Send email through EmailJS
//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (loading) return;

//     setStatus("");

//     // Read EmailJS credentials from environment variables
//     const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
//     const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
//     const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

//     // Check whether all EmailJS credentials exist
//     if (!serviceId || !templateId || !publicKey) {
//       console.error("EmailJS configuration is incomplete:", {
//         serviceIdExists: Boolean(serviceId),
//         templateIdExists: Boolean(templateId),
//         publicKeyExists: Boolean(publicKey),
//       });

//       setStatus("error");
//       return;
//     }

//     setLoading(true);

//     // Prepare form data for the EmailJS template
//     const templateParams = {
//       from_name: formData.from_name.trim(),
//       from_email: formData.from_email.trim(),
//       subject: formData.subject.trim(),
//       message: formData.message.trim(),
//     };

//     try {
//       const response = await emailjs.send(
//         serviceId,
//         templateId,
//         templateParams,
//         { publicKey },
//       );

//       console.info("EmailJS message accepted:", {
//         status: response.status,
//         text: response.text,
//       });

//       // Show success message
//       setStatus("success");

//       // Clear the form
//       setFormData({
//         from_name: "",
//         from_email: "",
//         subject: "",
//         message: "",
//       });
//     } catch (error) {
//       // Display detailed error in browser console
//       console.error("EmailJS sending failed:", {
//         status: error?.status,
//         text: error?.text,
//         message: error?.message,
//       });

//       setStatus("error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       {/* Open Modal Button */}
//       <button
//         type="button"
//         onClick={() => {
//           setStatus("");
//           setIsOpen(true);
//         }}
//         className={`inline-flex items-center h-11 w-48 content-center gap-2 rounded-xl
//         ${navbarColor} !bg-cyan-800 px-7 py-1 font-semibold text-white
//         hover:!bg-cyan-600 hover:shadow-lg hover:shadow-cyan-500/20
//         transition-all duration-300 text-nowrap`}
//       >
//         Contact Me
//         <Send size={17} />
//       </button>

//       {/* Contact Modal - Rendered directly inside document.body */}
//       {isOpen &&
//         createPortal(
//           <div
//             className="fixed inset-0 z-[999999] flex items-center
//             justify-center bg-slate-950/80 backdrop-blur-md
//             p-3 sm:p-5"
//             onMouseDown={(e) => {
//               if (e.target === e.currentTarget) {
//                 closeModal();
//               }
//             }}
//           >
//             {/* Modal Content */}
//             <div
//               role="dialog"
//               aria-modal="true"
//               aria-labelledby="contact-modal-title"
//               className="relative w-full max-w-xl max-h-[90dvh]
//               overflow-y-auto overscroll-contain rounded-2xl
//               border border-cyan-400/20 bg-transparent
//               p-5 sm:p-8 shadow-2xl shadow-cyan-950/40
//               animate-in fade-in zoom-in-95 duration-300"
//             >
//               {/* Close Button */}
//               <button
//                 type="button"
//                 onClick={closeModal}
//                 disabled={loading}
//                 aria-label="Close contact form"
//                 className="absolute right-4 top-4 rounded-full
//                 p-2 text-slate-400 hover:bg-cyan-400/10
//                 hover:text-cyan-400 transition disabled:opacity-50"
//               >
//                 <X size={22} />
//               </button>

//               {/* Heading */}
//               <div className="mb-7 pr-8">
//                 <div
//                   className="mb-4 flex h-12 w-12 items-center
//                   justify-center rounded-xl bg-cyan-400/10
//                   text-cyan-400"
//                 >
//                   <Mail size={25} />
//                 </div>

//                 <h2
//                   id="contact-modal-title"
//                   className="text-2xl sm:text-3xl font-bold text-white"
//                 >
//                   Let's work together
//                   <span className="text-cyan-400">.</span>
//                 </h2>

//                 <p className="mt-2 text-sm leading-relaxed text-slate-400">
//                   Have an interesting project or idea? Send me a message. I'd
//                   love to hear from you.
//                 </p>
//               </div>

//               {/* Success Message */}
//               {status === "success" ? (
//                 <div className="py-10 text-center">
//                   <CheckCircle2
//                     size={55}
//                     className="mx-auto mb-4 text-cyan-400"
//                   />

//                   <h3 className="text-2xl font-bold text-white">
//                     Message Sent!
//                   </h3>

//                   <p className="mt-2 text-slate-400">
//                     Thank you for contacting me. I'll get back to you soon.
//                   </p>

//                   <button
//                     type="button"
//                     onClick={closeModal}
//                     className="mt-6 rounded-lg bg-cyan-600
//                     px-6 py-3 font-semibold text-white
//                     hover:bg-cyan-500 transition"
//                   >
//                     Close
//                   </button>
//                 </div>
//               ) : (
//                 /* Contact Form */
//                 <form onSubmit={handleSubmit} className="space-y-5">
//                   {/* Name */}
//                   <div>
//                     <label
//                       htmlFor="contact-name"
//                       className="mb-2 block text-sm font-medium text-slate-300"
//                     >
//                       Your Name
//                     </label>

//                     <div className="relative">
//                       <User
//                         className="absolute left-4 top-1/2
//                         -translate-y-1/2 text-cyan-400"
//                         size={18}
//                       />

//                       <input
//                         ref={nameInputRef}
//                         id="contact-name"
//                         type="text"
//                         name="from_name"
//                         value={formData.from_name}
//                         onChange={handleChange}
//                         placeholder="Enter your name"
//                         autoComplete="name"
//                         required
//                         maxLength={100}
//                         className="w-full rounded-xl border border-slate-700
//                         bg-slate-900/70 py-3 pl-12 pr-4 text-white
//                         outline-none transition focus:border-cyan-400
//                         focus:ring-2 focus:ring-cyan-400/10"
//                       />
//                     </div>
//                   </div>

//                   {/* Email */}
//                   <div>
//                     <label
//                       htmlFor="contact-email"
//                       className="mb-2 block text-sm font-medium text-slate-300"
//                     >
//                       Email Address
//                     </label>

//                     <div className="relative">
//                       <Mail
//                         className="absolute left-4 top-1/2
//                         -translate-y-1/2 text-cyan-400"
//                         size={18}
//                       />

//                       <input
//                         id="contact-email"
//                         type="email"
//                         name="from_email"
//                         value={formData.from_email}
//                         onChange={handleChange}
//                         placeholder="example@email.com"
//                         autoComplete="email"
//                         required
//                         maxLength={254}
//                         className="w-full rounded-xl border border-slate-700
//                         bg-slate-900/70 py-3 pl-12 pr-4 text-white
//                         outline-none transition focus:border-cyan-400
//                         focus:ring-2 focus:ring-cyan-400/10"
//                       />
//                     </div>
//                   </div>

//                   {/* Subject */}
//                   <div>
//                     <label
//                       htmlFor="contact-subject"
//                       className="mb-2 block text-sm font-medium text-slate-300"
//                     >
//                       Subject
//                     </label>

//                     <input
//                       id="contact-subject"
//                       type="text"
//                       name="subject"
//                       value={formData.subject}
//                       onChange={handleChange}
//                       placeholder="What would you like to discuss?"
//                       required
//                       maxLength={150}
//                       className="w-full rounded-xl border border-slate-700
//                       bg-slate-900/70 px-4 py-3 text-white
//                       outline-none transition focus:border-cyan-400
//                       focus:ring-2 focus:ring-cyan-400/10"
//                     />
//                   </div>

//                   {/* Message */}
//                   <div>
//                     <label
//                       htmlFor="contact-message"
//                       className="mb-2 block text-sm font-medium text-slate-300"
//                     >
//                       Your Message
//                     </label>

//                     <div className="relative">
//                       <MessageSquare
//                         className="absolute left-4 top-4 text-cyan-400"
//                         size={18}
//                       />

//                       <textarea
//                         id="contact-message"
//                         name="message"
//                         value={formData.message}
//                         onChange={handleChange}
//                         placeholder="Tell me about your project..."
//                         required
//                         minLength={10}
//                         maxLength={3000}
//                         rows={5}
//                         className="w-full resize-none rounded-xl
//                         border border-slate-700 bg-slate-900/70
//                         py-3 pl-12 pr-4 text-white outline-none
//                         transition focus:border-cyan-400
//                         focus:ring-2 focus:ring-cyan-400/10"
//                       />
//                     </div>
//                   </div>

//                   {/* Error */}
//                   {status === "error" && (
//                     <p role="alert" className="text-sm text-red-400">
//                       Sorry, your message could not be sent. Please try again
//                       later.
//                     </p>
//                   )}

//                   {/* Submit Button */}
//                   <button
//                     type="submit"
//                     disabled={loading}
//                     className="flex w-full items-center justify-center
//                     gap-3 rounded-xl bg-cyan-600 px-6 py-4
//                     font-semibold text-white transition-all
//                     hover:bg-cyan-500 hover:shadow-lg
//                     hover:shadow-cyan-500/20
//                     disabled:cursor-not-allowed disabled:opacity-60"
//                   >
//                     {loading ? (
//                       <>
//                         <span
//                           className="h-5 w-5 animate-spin rounded-full
//                           border-2 border-white/30 border-t-white"
//                         />
//                         Sending Message...
//                       </>
//                     ) : (
//                       <>
//                         Send Message
//                         <Send size={18} />
//                       </>
//                     )}
//                   </button>

//                   <p className="text-center text-xs text-slate-500">
//                     Your information will only be used to respond to your
//                     message.
//                   </p>
//                 </form>
//               )}
//             </div>
//           </div>,
//           document.body,
//         )}
//     </>
//   );
// };

// export default ContactModal;




import emailjs from "@emailjs/browser";
import { useState } from "react";
import {
  CheckCircle2,
  Mail,
  MessageSquare,
  Send,
  User,
  MapPin,
  Phone,
  Globe,
  ArrowUpRight,
  Code2,
  ChevronDown,
} from "lucide-react";

import {
  SiYoutube,
  SiFacebook,
  SiGithub,
  SiTiktok,
  SiGmail,
  SiGit,

} from "react-icons/si";
import { Link } from "react-router-dom";
import { FaLinkedin, FaLinkedinIn, FaLocationArrow, FaPhone, FaRegCopyright } from "react-icons/fa";
import ResponsiveNavbar from "../Component/ResponsiveNavbar";
export default function ContactPage() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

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

  // Send email through EmailJS
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (loading) return;

    setStatus("");

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim();
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim();
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim();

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

      setStatus("success");

      setFormData({
        from_name: "",
        from_email: "",
        subject: "",
        message: "",
      });
    } catch (error) {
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
    <main className="overflow-hidden bg-white text-slate-800">
      <ResponsiveNavbar/>
      {/* HERO SECTION */}
      <section className="relative isolate overflow-hidden ">
        <div className="absolute -left-40 top-10 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute -right-40 bottom-0 -z-10 h-96 w-96 rounded-full bg-blue-500/10 blur-[120px]" />

        <div className="mx-auto grid min-h-[520px] max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 lg:px-12">

          <div className="text-center md:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm font-semibold text-cyan-400">
              <Mail size={16} />
              Let's Connect
            </span>

            <h1 className="mt-7 text-4xl font-bold leading-tight  sm:text-5xl lg:text-6xl">
              Contact Us<span className="text-cyan-400">.</span>
            </h1>

            <p className="mx-auto mt-6 max-w-xl text-base leading-8 text-slate-700 md:mx-0 md:text-lg">
              Have a project in mind, need a professional website, or simply
              want to discuss an idea? I'd love to hear from you.
              Let's connect and turn your ideas into meaningful digital
              experiences.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-4 md:justify-start">
              <a
                href="#contact-details"
                className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-500 hover:shadow-lg hover:shadow-cyan-500/20"
              >
                Get In Touch
                <ArrowUpRight size={19} />
              </a>

              <a
                href="#faq"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-600 px-7 py-3.5
                 font-semibold transition hover:border-cyan-400
                 text-cyan-600"
              >
                FAQs
                <ChevronDown size={18} />
              </a>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-lg">
            <div className="absolute -inset-5 rounded-3xl bg-cyan-500/10 blur-2xl" />

            <img
              src="/images/removedbg.png"
              alt="Contact and website development"
              className="relative h-[300px] w-full rounded-3xl border border-cyan-400/20 object-cover shadow-2xl shadow-cyan-950/40 sm:h-[400px]"
            />

            <div className="absolute -bottom-5 left-5 right-5 rounded-2xl border border-white/10 bg-slate-900/90 p-4 shadow-xl backdrop-blur-md sm:left-10 sm:right-10">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Code2 size={25} />
                </div>

                <div>
                  <h3 className="font-semibold text-white">
                    Let's Build Something Great
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Your ideas deserve a great digital experience.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* CONTACT SECTION */}
      <section
        id="contact-details"
        className="bg-slate-50 px-6 py-24 lg:px-12"
      >
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto mb-16 max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Contact Information
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Let's Start a Conversation
              <span className="text-cyan-600">.</span>
            </h2>

            <p className="mt-5 leading-8 text-slate-600">
              Whether you have a question, a business opportunity, or a
              project you'd like to discuss, choose your preferred way
              to get in touch.
            </p>
          </div>

          <div className="grid gap-8 lg:grid-cols-2">

            {/* CONTACT INFORMATION */}
            <div className="rounded-3xl bg-[#080F1E] p-7 text-white shadow-xl shadow-slate-900/10 sm:p-10">

              <span className="text-sm font-semibold uppercase tracking-widest text-cyan-400">
                Get In Touch
              </span>

              <h3 className="mt-4 text-3xl font-bold">
                Contact Us<span className="text-cyan-400">.</span>
              </h3>

              <p className="mt-4 leading-8 text-slate-400">
                Have questions or looking for professional web development
                services? Feel free to reach out. I'm always open to
                discussing new ideas and opportunities.
              </p>

              {/* EMAIL */}
              <div className="mt-10 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Mail size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Email</h4>
                  <a
                    href="mailto:wakillysefatullah@gmail.com"
                    className="mt-2 inline-block break-all text-slate-400 transition hover:text-cyan-400"
                  >
                    wakillysefatullah@gmail.com
                  </a>
                </div>
              </div>

              {/* WHATSAPP */}
              <div className="mt-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <Phone size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-white">WhatsApp</h4>
                  <a
                    href="https://wa.me/93784620462"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-block text-slate-400 transition hover:text-cyan-400"
                  >
                    0784620462
                  </a>
                </div>
              </div>

              {/* ADDRESS */}
              <div className="mt-7 flex items-start gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-cyan-400/10 text-cyan-400">
                  <MapPin size={22} />
                </div>

                <div>
                  <h4 className="font-semibold text-white">Address</h4>
                  <p className="mt-2 text-slate-400">
                    Balkh, Afghanistan
                  </p>
                </div>
              </div>

              {/* SERVICES */}
              <div className="mt-10 border-t border-slate-700 pt-8">
                <div className="flex items-center gap-3">
                  <Globe className="text-cyan-400" size={21} />
                  <h4 className="font-bold text-white">
                    Web Development
                  </h4>
                </div>

                <p className="mt-3 leading-7 text-slate-400">
                  Modern website design, frontend development,
                  responsive web applications, and SEO-friendly
                  digital experiences.
                </p>
              </div>

              {/* SOCIAL MEDIA */}
              <div className="mt-9 border-t border-slate-700 pt-8">
                <h4 className="font-bold text-white">Follow Me</h4>

                <div className="mt-5 flex flex-wrap gap-3">
                  <a
                    href="https://www.youtube.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="YouTube"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <SiYoutube size={19} />
                  </a>

                  <a
                    href="https://www.facebook.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Facebook"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <SiFacebook size={19} />
                  </a>

                  <a
                    href="https://www.linkedin.com/in/sefatullahwakilly/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <FaLinkedin size={19} />
                  </a>

                  <a
                    href="https://github.com/sefatullahwakilly"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <SiGithub size={19} />
                  </a>

                  <a
                    href="https://www.tiktok.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="TikTok"
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-slate-700 text-slate-300 transition hover:border-cyan-400 hover:bg-cyan-400/10 hover:text-cyan-400"
                  >
                    <SiTiktok size={19} />
                  </a>
                </div>
              </div>

            </div>

            {/* EMAILJS CONTACT FORM */}
            <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-xl shadow-slate-900/5 sm:p-10">

              <div className="mb-8">
                <span className="text-sm font-bold uppercase tracking-widest text-cyan-700">
                  Send a Message
                </span>

                <h3 className="mt-3 text-3xl font-bold text-slate-900">
                  Contact Us<span className="text-cyan-600">.</span>
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  Tell me a little about yourself and what you have in mind.
                  I'll review your message and get back to you as soon as possible.
                </p>
              </div>

              {/* SUCCESS MESSAGE */}
              {status === "success" ? (
                <div className="flex min-h-[450px] flex-col items-center justify-center text-center">
                  <CheckCircle2 size={65} className="mb-5 text-cyan-600" />

                  <h3 className="text-2xl font-bold text-slate-900">
                    Message Sent!
                  </h3>

                  <p className="mt-3 max-w-sm leading-7 text-slate-500">
                    Thank you for reaching out. Your message has been
                    submitted successfully. I'll get back to you soon.
                  </p>

                  <button
                    type="button"
                    onClick={() => setStatus("")}
                    className="mt-7 rounded-xl bg-cyan-700 px-7 py-3 font-semibold text-white transition hover:bg-cyan-600"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">

                  {/* NAME */}
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Your Name
                    </label>

                    <div className="relative">
                      <User
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-700"
                        size={18}
                      />

                      <input
                        id="contact-name"
                        type="text"
                        name="from_name"
                        value={formData.from_name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                        autoComplete="name"
                        required
                        maxLength={100}
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>
                  </div>

                  {/* EMAIL */}
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Email Address
                    </label>

                    <div className="relative">
                      <Mail
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-cyan-700"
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
                        className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>
                  </div>

                  {/* SUBJECT */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-2 block text-sm font-semibold text-slate-700"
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
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3.5 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                    />
                  </div>

                  {/* MESSAGE */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block text-sm font-semibold text-slate-700"
                    >
                      Your Message
                    </label>

                    <div className="relative">
                      <MessageSquare
                        className="absolute left-4 top-4 text-cyan-700"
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
                        rows={6}
                        className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 py-3.5 pl-12 pr-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-cyan-500 focus:bg-white focus:ring-4 focus:ring-cyan-500/10"
                      />
                    </div>
                  </div>

                  {/* ERROR */}
                  {status === "error" && (
                    <p
                      role="alert"
                      className="rounded-xl bg-red-50 p-4 text-sm text-red-600"
                    >
                      Sorry, your message could not be sent. Please check
                      your connection and try again later.
                    </p>
                  )}

                  {/* SUBMIT */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="flex w-full items-center justify-center gap-3 rounded-xl bg-cyan-700 px-6 py-4 font-semibold text-white transition hover:bg-cyan-600 hover:shadow-lg hover:shadow-cyan-600/20 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {loading ? (
                      <>
                        <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/30 border-t-white" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        Send Message
                        <Send size={18} />
                      </>
                    )}
                  </button>

                  <p className="text-center text-xs leading-6 text-slate-400">
                    Your information will only be used to respond to your message.
                  </p>
                </form>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section id="faq" className="bg-white px-6 py-24 lg:px-12">
        <div className="mx-auto max-w-4xl">

          <div className="mb-14 text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-cyan-700">
              Frequently Asked Questions
            </span>

            <h2 className="mt-4 text-3xl font-bold text-slate-900 sm:text-4xl">
              Have Questions?
              <span className="text-cyan-600"> We've Got Answers.</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-500">
              Here are answers to some common questions about my services,
              project process, and collaboration.
            </p>
          </div>

          <div className="space-y-4">

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                What types of websites and applications do you develop?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                I develop modern business websites, personal portfolios,
                landing pages, and responsive web applications. Each project
                is designed around its goals, audience, and requirements.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                How can I start a project with you?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                Send me a message using the contact form, email, or WhatsApp.
                Describe your idea, requirements, and goals. We can then
                discuss the next steps.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                How much does website development cost?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                Pricing depends on the project's complexity, features,
                design requirements, and timeline. Contact me with your
                requirements to discuss a suitable quotation.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                Can we work together remotely?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                Yes. I can collaborate remotely with clients in Afghanistan
                and internationally through online communication, project
                updates, and clearly defined milestones.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                Will my website work on mobile devices?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                Yes. Responsive design is an important part of my development
                process. Websites are designed to provide a consistent
                experience across mobile phones, tablets, and desktops.
              </p>
            </details>

            <details className="group rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:border-cyan-300 hover:bg-white">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-slate-800">
                How long does it take to complete a website?
                <ChevronDown className="shrink-0 text-cyan-700 transition group-open:rotate-180" size={21} />
              </summary>
              <p className="mt-4 leading-8 text-slate-600">
                The timeline depends on the number of pages, required
                features, design complexity, and feedback process.
                A timeline can be agreed upon after discussing your project.
              </p>
            </details>

          </div>

          {/* FAQ CTA */}
          <div className="mt-12 rounded-3xl bg-[#080F1E] p-8 text-center sm:p-10">
            <h3 className="text-2xl font-bold text-white">
              Still Have Questions?
            </h3>

            <p className="mx-auto mt-3 max-w-xl leading-7 text-slate-400">
              Don't hesitate to get in touch. Let's discuss your questions
              and explore how we can work together.
            </p>

            <a
              href="#contact-details"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-7 py-3.5 font-semibold text-white transition hover:bg-cyan-500"
            >
              Contact Me
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="relative  isolate overflow-hidden bg-[#080F1E] text-slate-200 px-8 md:px-16 lg:px-32 pt-18 pb-6">
        {/* Background glow effects */}
        <div className="absolute -top-32 -right-20 -z-10 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />
        <div className="absolute bottom-0 -left-20 -z-10 h-80 w-80 rounded-full bg-blue-600/10 blur-[120px]" />

        {/* Top accent line */}
        <div className="absolute top-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent" />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4  gap-10 lg:gap-8">
          {/* About and social media */}
          <div>
            <h2 className="text-2xl lg:text-3xl font-bold mb-5 text-white">
              Sefatullah <span className="text-cyan-400">Wakilly.</span>
            </h2>

            <p className="text-slate-400 leading-relaxed text-sm">
              I'm a Frontend Website and Web Application Developer in Balkh,
              Afghanistan. I build fast, secure, and modern websites and web
              applications for your company.
            </p>

            <div className="flex flex-wrap gap-4 mt-7">
              <SiGit
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
              <SiGithub
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
              <FaLinkedinIn
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
              <SiFacebook
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
              <SiTiktok
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
              <SiYoutube
                size={22}
                className="text-slate-400 hover:text-cyan-400 hover:scale-125 transition-all duration-300 cursor-pointer"
              />
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-lg text-white mb-5">Quick Links</h3>

            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link
                  to="/"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  Home
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/Services"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  Services
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/About"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  About
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/Portfolio"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  Portfolio
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/Products"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  Products
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
              <li>
                <Link
                  to="/Blog"
                  className="group flex items-center gap-2 hover:text-cyan-400 hover:translate-x-1 transition-all duration-300"
                >
                  Blog
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100 transition-all"
                  />
                </Link>
              </li>
            </ul>
          </div>

          {/* My Products */}
          <div>
            <h3 className="font-bold text-lg text-white mb-5">My Products</h3>

            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <a
                  href="http://localhost:5175"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-2 hover:text-cyan-400 transition-all"
                >
                  EasyCount
                  <ArrowUpRight
                    size={16}
                    className="text-cyan-400 opacity-0 group-hover:opacity-100"
                  />
                </a>
              </li>

              <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                MySelfPortfolio
                <ArrowUpRight
                  size={16}
                  className="text-cyan-400 opacity-0 group-hover:opacity-100"
                />
              </li>

              <li className="group flex items-center gap-2 hover:text-cyan-400 transition-all cursor-pointer">
                Pharmacy System
                <ArrowUpRight
                  size={16}
                  className="text-cyan-400 opacity-0 group-hover:opacity-100"
                />
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold text-lg text-white mb-5">Contact Me</h3>

            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                <SiGmail size={21} className="text-cyan-400 shrink-0" />
                Contact@wakillysefatullah.com
              </li>

              <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                <FaPhone size={20} className="text-cyan-400 shrink-0" />
                +93 784 620 462
              </li>

              <li className="flex items-center gap-3 group hover:text-cyan-400 transition-all">
                <FaLocationArrow size={20} className="text-cyan-400 shrink-0" />
                Balkh, Afghanistan
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-cyan-400/20 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center gap-5 text-xs md:text-sm text-slate-500">
          <p className="flex items-center gap-1 flex-wrap justify-center">
            Copyright <FaRegCopyright size={13} />
            2026{" "}
            <span className="text-slate-300 font-medium">
              Sefatullah Wakilly.
            </span>
          </p>

          <div className="flex flex-wrap justify-center gap-6">
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-cyan-400 transition-colors">
              Privacy Policy
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
};
