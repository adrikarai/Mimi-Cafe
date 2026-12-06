
import { useState, useLayoutEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faLocationDot, faPhone, faEnvelope, faClock,
  faPaperPlane, faCheck, faXmark, faMapMarkedAlt, faMugHot
} from "@fortawesome/free-solid-svg-icons";

const initialForm = {
  name: "", email: "", phone: "", service: "", message: ""
};

export default function Contact() {
  const [formData, setFormData] = useState(initialForm);
  const [toast, setToast] = useState(false);

  // Refresh par page top par lana
  useLayoutEffect(() => {
    window.history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
  }, []);

  // Form input handle karna
 const handleChange = (e) => {
  const { name, value } = e.target;

  setFormData((previous) => ({
    ...previous,
    [name]: value,
  }));
};

  // Form submit aur localStorage
  const handleSubmit = (e) => {
    e.preventDefault();
    const hasEmptyField = Object.values(formData).some(
  (value) => !value.trim()
);

if (hasEmptyField) {
  alert("Please fill in all fields.");
  return;
}

    try {
const storedData = JSON.parse(
  localStorage.getItem("mimiContactData") || "[]"
);

const oldData = Array.isArray(storedData) ? storedData : [];

const cleanedData = {
  ...formData,
  name: formData.name.trim(),
  email: formData.email.trim().toLowerCase(),
  phone: formData.phone.trim(),
  service: formData.service.trim(),
  message: formData.message.trim(),
};

oldData.push({
  ...cleanedData,
  id: Date.now(),
  date: new Date().toISOString(),
});

localStorage.setItem("mimiContactData", JSON.stringify(oldData));


      setFormData(initialForm);
      setToast(true);

      setTimeout(() => setToast(false), 4000);
   } catch {
  alert("Unable to save your message. Please try again.");
}
  };

  return (
    <main className="min-h-screen overflow-hidden bg-[#FFF5EC] text-[#292329] transition-colors duration-300 dark:bg-[#19151A] dark:text-white">

      {/* SUCCESS TOAST */}
      {toast && (
        <div role="status" aria-live="polite" className="fixed right-5 top-5 z-50 flex max-w-[90%] items-center gap-3 rounded-2xl bg-[#292329] px-6 py-4 text-white shadow-2xl">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#C8F45A] text-[#292329]">
            <FontAwesomeIcon icon={faCheck} />
          </span>

          <div>
       <p className="font-bold">Message Saved!</p>
<p className="text-sm text-gray-300">
  Your message has been saved in this browser. Thanks for connecting with MIMI!
</p>
          </div>

          <button type="button" onClick={() => setToast(false)} aria-label="Close notification" className="ml-2 text-gray-300 hover:text-white">
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>
      )}

      {/* PAGE HEADING */}
      <section className="mx-auto max-w-7xl px-5 pb-8 pt-14 text-center">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#F23883]/10 px-5 py-2 text-sm font-bold text-[#F23883]">
          <FontAwesomeIcon icon={faMugHot} /> WE WOULD LOVE TO HEAR FROM YOU
        </span>

        <h1 className="mt-5 text-4xl font-black md:text-6xl">
          Get In <span className="text-[#F23883]">Touch!</span>
        </h1>

        <p className="mx-auto mt-4 max-w-xl leading-7 text-[#756A70] dark:text-[#B9AAB4]">
          Have a question, feedback or a special request?
          We are always happy to connect with you.
        </p>
      </section>

      {/* CONTACT FORM SECTION */}
      <section className="mx-auto max-w-7xl px-5 pb-16">
        <div className="grid overflow-hidden rounded-[35px] border border-[#FCE0EA] bg-white shadow-xl transition-colors duration-300 dark:border-[#493743] dark:bg-[#282129] lg:grid-cols-2">

          {/* LEFT SIDE */}
          <div className="relative flex flex-col justify-between overflow-hidden bg-[#292329] p-8 text-white md:p-12">
            <div className="absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-[#F23883] opacity-30 blur-[90px]" />
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#C8F45A] opacity-10 blur-[100px]" />

            <div className="relative z-10">
              <h2 className="mt-4 text-4xl font-black leading-tight md:text-5xl">
                Drop Us A <span className="text-[#F23883]">Message!</span>
              </h2>

              <p className="mt-5 leading-8 text-gray-300">
                Whether it's feedback, a question or a special request,
                our team is ready to help you.
              </p>

              {/* CONTACT DETAILS */}
              <div className="mt-10 space-y-7">

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F23883]">
                    <FontAwesomeIcon icon={faPhone} />
                  </div>
                  <div>
                    <p className="font-bold">Give Us A Call</p>
                    <a href="tel:+917878008871" className="text-sm text-gray-300 hover:text-[#C8F45A]">
                      +91 7878008871
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C8F45A] text-[#292329]">
                    <FontAwesomeIcon icon={faEnvelope} />
                  </div>
                  <div>
                    <p className="font-bold">Send An Email</p>
                    <a href="mailto:hello@mimicafe.com" className="text-sm text-gray-300 hover:text-[#C8F45A]">
                      hello@mimicafe.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F23883]">
                    <FontAwesomeIcon icon={faLocationDot} />
                  </div>
                  <div>
                    <p className="font-bold">Our Location</p>
                    <p className="text-sm text-gray-300">Jodhpur, Rajasthan, India</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#C8F45A] text-[#292329]">
                    <FontAwesomeIcon icon={faClock} />
                  </div>
                  <div>
                    <p className="font-bold">Opening Hours</p>
                    <p className="text-sm text-gray-300">Monday - Sunday</p>
                    <p className="text-sm text-gray-300">10:00 AM - 10:00 PM</p>
                  </div>
                </div>

              </div>
            </div>

            <div className="relative z-10 mt-12 border-t border-gray-600 pt-6">
              <p className="text-sm text-gray-300">
                Good Food, Good Mood & Great Conversations!
              </p>
            </div>
          </div>

          {/* RIGHT SIDE FORM */}
          <div className="p-7 transition-colors duration-300 md:p-12">
            <h2 className="mb-2 text-3xl font-black">Send A Message</h2>
            <p className="mb-8 text-[#756A70] dark:text-[#B9AAB4]">
              Fill out the form and we'll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* NAME AND EMAIL */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-bold">Your Name *</label>
                  <input
                    type="text" id="name" name="name" value={formData.name}
                    onChange={handleChange} placeholder="Enter your name"
                    autoComplete="name" required
                    className="w-full rounded-xl border border-[#FCE0EA] bg-[#FFF5EC] px-4 py-3 text-[#292329] outline-none transition focus:border-[#F23883] focus:ring-2 focus:ring-[#F23883]/20 dark:border-[#493743] dark:bg-[#352B36] dark:text-white dark:placeholder:text-[#A99AA5]"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="mb-2 block text-sm font-bold">Email Address *</label>
                  <input
                    type="email" id="email" name="email" value={formData.email}
                    onChange={handleChange} placeholder="Enter your email"
                    autoComplete="email" required
                    className="w-full rounded-xl border border-[#FCE0EA] bg-[#FFF5EC] px-4 py-3 text-[#292329] outline-none transition focus:border-[#F23883] focus:ring-2 focus:ring-[#F23883]/20 dark:border-[#493743] dark:bg-[#352B36] dark:text-white dark:placeholder:text-[#A99AA5]"
                  />
                </div>
              </div>

              {/* PHONE AND SERVICE */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="phone" className="mb-2 block text-sm font-bold">Phone Number *</label>
                  <input
                    type="tel" id="phone" name="phone" value={formData.phone}
                    onChange={handleChange} placeholder="Enter phone number"
                    autoComplete="tel" pattern="[0-9]{10}" maxLength={10}
                    title="Please enter a 10-digit phone number" required
                    className="w-full rounded-xl border border-[#FCE0EA] bg-[#FFF5EC] px-4 py-3 text-[#292329] outline-none transition focus:border-[#F23883] dark:border-[#493743] dark:bg-[#352B36] dark:text-white dark:placeholder:text-[#A99AA5]"
                  />
                </div>

                <div>
                  <label htmlFor="service" className="mb-2 block text-sm font-bold">Select Service *</label>
                  <select
                    id="service" name="service" value={formData.service}
                    onChange={handleChange} required
                    className="w-full rounded-xl border border-[#FCE0EA] bg-[#FFF5EC] px-4 py-3 text-[#292329] outline-none transition focus:border-[#F23883] dark:border-[#493743] dark:bg-[#352B36] dark:text-white"
                  >
                    <option value="">Choose a service</option>
                    <option value="Dine In">Dine In</option>
                    <option value="Takeaway">Takeaway</option>
                    <option value="Table Reservation">Table Reservation</option>
                    <option value="Birthday Party">Birthday Party</option>
                    <option value="Catering">Catering</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* MESSAGE */}
              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-bold">Your Message *</label>
                <textarea
                  id="message" name="message" value={formData.message}
                  onChange={handleChange} rows="5"
                  placeholder="Write your message here..." required
                  className="w-full resize-none rounded-xl border border-[#FCE0EA] bg-[#FFF5EC] px-4 py-3 text-[#292329] outline-none transition focus:border-[#F23883] focus:ring-2 focus:ring-[#F23883]/20 dark:border-[#493743] dark:bg-[#352B36] dark:text-white dark:placeholder:text-[#A99AA5]"
                />
              </div>

              {/* SUBMIT BUTTON */}
              <button
                type="submit"
  aria-label="Save contact message"
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#F23883] py-4 font-bold text-white transition duration-300 hover:bg-[#D92770] hover:shadow-lg"
              >
                Send Message <FontAwesomeIcon icon={faPaperPlane} />
              </button>

            </form>
          </div>
        </div>
      </section>

      {/* GOOGLE MAP SECTION */}
      <section className="mx-auto max-w-7xl px-5 pb-24">
        <div className="mb-10 text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-[#F23883]">Find Us Here</span>
          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            Visit <span className="text-[#F23883]">MIMI Cafe</span>
          </h2>
          <p className="mt-3 text-[#756A70] dark:text-[#B9AAB4]">
            We'd love to welcome you to our cafe in Jodhpur!
          </p>
        </div>

        <div className="grid items-stretch gap-6 md:grid-cols-3">

          {/* MAP */}
          <div className="rounded-3xl border border-[#FCE0EA] bg-white p-3 shadow-lg dark:border-[#493743] dark:bg-[#282129] md:col-span-2">
            <iframe
              title="MIMI Cafe location in Jodhpur Rajasthan"
              src="https://maps.google.com/maps?q=Jodhpur%2C%20Rajasthan%2C%20India&t=&z=13&ie=UTF8&iwloc=&output=embed"
              width="100%" height="350"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="rounded-2xl"
            />
          </div>

          {/* ADDRESS CARD */}
          <div className="flex flex-col justify-center rounded-3xl bg-[#292329] p-8 text-white">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F23883] text-xl">
              <FontAwesomeIcon icon={faLocationDot} />
            </div>

            <h3 className="mb-4 text-2xl font-black">Our Address</h3>
            <p className="leading-7 text-gray-300">
              MIMI Cafe<br />Jodhpur, Rajasthan<br />India
            </p>

            <a
              href="https://www.google.com/maps/search/?api=1&query=Jodhpur%2C+Rajasthan%2C+India"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-xl bg-[#C8F45A] px-5 py-3 font-bold text-[#292329] transition hover:bg-white"
            >
              Get Directions <FontAwesomeIcon icon={faMapMarkedAlt} />
            </a>
          </div>

        </div>
      </section>

    </main>
  );
}
