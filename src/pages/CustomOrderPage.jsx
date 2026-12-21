import React, { useState } from "react";
import {
  CheckCircle2,
  Clock,
  Image as ImageIcon,
  MapPin,
  Sparkles,
  Upload,
  X,
} from "lucide-react";
import { useStore } from "../context/StoreContext";

const CustomShippingForm = ({ req, defaultName, onSave }) => {
  const [addr, setAddr] = useState({
    fullName: defaultName || req.customerName || "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!addr.fullName.trim() || !addr.address.trim() || !addr.city.trim() || !addr.pincode.trim()) {
      return;
    }
    onSave(
      req.id,
      {
        shippingDetails: {
          fullName: addr.fullName.trim(),
          phone: addr.phone.trim(),
          address: addr.address.trim(),
          city: addr.city.trim(),
          pincode: addr.pincode.trim(),
        },
        status: "Ready to Ship",
      },
      "Shipping address saved! Your custom order is Ready to Ship."
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mt-3 space-y-2.5 rounded-xl border border-[#E8CFC0] bg-white p-3.5 text-xs"
    >
      <p className="flex items-center gap-1.5 font-semibold text-[#11231e]">
        <MapPin size={14} className="text-[#6F4E37]" />
        Your custom piece is completed! Enter delivery address for shipping:
      </p>
      <div className="grid gap-2 sm:grid-cols-2">
        <input
          type="text"
          required
          value={addr.fullName}
          onChange={(e) => setAddr({ ...addr, fullName: e.target.value })}
          placeholder="Receiver Full Name *"
          className="rounded-lg border border-[#E8CFC0] px-3 py-2 focus:border-[#11231e] focus:outline-none"
        />
        <input
          type="text"
          required
          value={addr.phone}
          onChange={(e) => setAddr({ ...addr, phone: e.target.value })}
          placeholder="Phone Number *"
          className="rounded-lg border border-[#E8CFC0] px-3 py-2 focus:border-[#11231e] focus:outline-none"
        />
      </div>
      <input
        type="text"
        required
        value={addr.address}
        onChange={(e) => setAddr({ ...addr, address: e.target.value })}
        placeholder="House No, Street, Landmark *"
        className="w-full rounded-lg border border-[#E8CFC0] px-3 py-2 focus:border-[#11231e] focus:outline-none"
      />
      <div className="grid grid-cols-2 gap-2">
        <input
          type="text"
          required
          value={addr.city}
          onChange={(e) => setAddr({ ...addr, city: e.target.value })}
          placeholder="City *"
          className="rounded-lg border border-[#E8CFC0] px-3 py-2 focus:border-[#11231e] focus:outline-none"
        />
        <input
          type="text"
          required
          value={addr.pincode}
          onChange={(e) => setAddr({ ...addr, pincode: e.target.value })}
          placeholder="PIN Code *"
          className="rounded-lg border border-[#E8CFC0] px-3 py-2 focus:border-[#11231e] focus:outline-none"
        />
      </div>
      <button
        type="submit"
        className="w-full rounded-full bg-[#11231e] py-2 text-xs font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
      >
        Confirm Shipping Address
      </button>
    </form>
  );
};

const ITEM_TYPES = [
  "Custom Crochet Bouquet",
  "Amigurumi Plushie",
  "Cardigan / Clothing",
  "Tote Bag / Purse",
  "Home Decor / Coasters",
  "Personalized Gift Hamper",
];

const CustomOrderPage = () => {
  const { user, customRequests, submitCustomRequest, updateCustomRequest } =
    useStore();

  const [form, setForm] = useState({
    itemType: ITEM_TYPES[0],
    customerName: user?.name || "",
    contact: user?.email || "",
    colors: "",
    size: "",
    budget: "",
    neededBy: "",
    description: "",
  });
  const [referenceImage, setReferenceImage] = useState("");
  const [error, setError] = useState("");
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handlePhotoUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 3 * 1024 * 1024) {
      setError("Please upload an image smaller than 3 MB.");
      return;
    }
    setError("");
    const reader = new FileReader();
    reader.onloadend = () => {
      setReferenceImage(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (
      !form.customerName.trim() ||
      !form.contact.trim() ||
      !form.description.trim()
    ) {
      setError("Please fill in your name, contact info, and design details.");
      return;
    }

    const created = submitCustomRequest({
      ...form,
      customerName: form.customerName.trim(),
      contact: form.contact.trim(),
      colors: form.colors.trim() || "Maker's choice",
      size: form.size.trim() || "Standard",
      budget: form.budget.trim() || "Open to quote",
      description: form.description.trim(),
      referenceImage,
    });

    setLastSubmitted(created);
    setForm({
      itemType: ITEM_TYPES[0],
      customerName: user?.name || "",
      contact: user?.email || "",
      colors: "",
      size: "",
      budget: "",
      neededBy: "",
      description: "",
    });
    setReferenceImage("");
  };

  return (
    <div className="min-h-screen bg-[#FDECE2] py-12">
      <div className="w-full px-5 sm:px-8 lg:px-12">
        {/* Header Banner */}
        <div className="rounded-3xl bg-[#11231e] p-8 text-[#FDECE2] sm:p-12">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#D99B82]/40 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-[#D99B82]">
            <Sparkles size={13} />
            Custom Order Builder
          </span>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">
            Request Your Custom Crochet Piece
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#FDECE2]/80 sm:text-base">
            Have a dream bouquet, specific plushie character, or custom-sized
            cardigan in mind? Upload a reference photo, pick your yarn shades,
            and get a personalized quote from YarnBloom Studio.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left: Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6 sm:p-8"
            >
              <h2 className="font-serif text-3xl font-bold text-[#11231e]">
                Tell Us About Your Design
              </h2>
              <p className="mt-1 text-sm text-[#5C6B66]">
                We usually reply with pricing and crafting time within 24 hours.
              </p>

              {error && (
                <div className="mt-4 rounded-xl bg-red-50 px-4 py-2.5 text-sm text-red-700">
                  {error}
                </div>
              )}

              {lastSubmitted && (
                <div className="mt-4 flex items-start gap-3 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
                  <CheckCircle2
                    size={20}
                    className="mt-0.5 shrink-0 text-emerald-700"
                  />
                  <div>
                    <p className="font-semibold">
                      Request {lastSubmitted.id} received!
                    </p>
                    <p className="mt-0.5 text-xs text-emerald-800">
                      Track your quote status in the &ldquo;Your Custom
                      Requests&rdquo; panel on the right.
                    </p>
                  </div>
                </div>
              )}

              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    What would you like us to crochet?
                  </label>
                  <select
                    value={form.itemType}
                    onChange={(e) =>
                      setForm({ ...form, itemType: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm text-[#11231e] focus:border-[#11231e] focus:outline-none"
                  >
                    {ITEM_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.customerName}
                    onChange={(e) =>
                      setForm({ ...form, customerName: e.target.value })
                    }
                    placeholder="e.g. Ananya"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Email or WhatsApp Number *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.contact}
                    onChange={(e) =>
                      setForm({ ...form, contact: e.target.value })
                    }
                    placeholder="you@example.com / +91..."
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Preferred Colors / Yarn Shades
                  </label>
                  <input
                    type="text"
                    value={form.colors}
                    onChange={(e) =>
                      setForm({ ...form, colors: e.target.value })
                    }
                    placeholder="e.g. Blush pink, sage green, ivory"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Size / Dimensions
                  </label>
                  <input
                    type="text"
                    value={form.size}
                    onChange={(e) => setForm({ ...form, size: e.target.value })}
                    placeholder="e.g. Medium, 12 inches, or Size M"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Estimated Budget (₹)
                  </label>
                  <input
                    type="text"
                    value={form.budget}
                    onChange={(e) =>
                      setForm({ ...form, budget: e.target.value })
                    }
                    placeholder="e.g. ₹1000 - ₹1800"
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Needed By Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={form.neededBy}
                    onChange={(e) =>
                      setForm({ ...form, neededBy: e.target.value })
                    }
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>

                {/* Reference Photo Upload */}
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Upload Reference / Inspiration Photo
                  </label>
                  <div className="rounded-2xl border border-dashed border-[#E8CFC0] bg-white p-5">
                    {referenceImage ? (
                      <div className="flex items-center gap-4">
                        <img
                          src={referenceImage}
                          alt="Reference preview"
                          className="h-24 w-24 rounded-xl border border-[#E8CFC0] object-cover"
                        />
                        <div className="flex-1">
                          <p className="text-sm font-medium text-[#11231e]">
                            Reference photo attached
                          </p>
                          <p className="text-xs text-[#5C6B66]">
                            Our makers will use this for design & color matching.
                          </p>
                          <button
                            type="button"
                            onClick={() => setReferenceImage("")}
                            className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-red-600 hover:underline"
                          >
                            <X size={13} /> Remove photo
                          </button>
                        </div>
                      </div>
                    ) : (
                      <label className="flex cursor-pointer flex-col items-center justify-center text-center">
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#FDECE2] text-[#11231e]">
                          <Upload size={18} />
                        </div>
                        <span className="mt-2 text-sm font-medium text-[#11231e]">
                          Click to upload a reference photo
                        </span>
                        <span className="mt-0.5 text-xs text-[#5C6B66]">
                          PNG, JPG or WEBP (max 3 MB)
                        </span>
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    )}
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-[#11231e]">
                    Design Details & Special Instructions *
                  </label>
                  <textarea
                    rows={4}
                    required
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                    placeholder="Describe flower count, plushie expression, cardigan sleeve style, initials, or gift note..."
                    className="w-full rounded-xl border border-[#E8CFC0] bg-white px-4 py-2.5 text-sm focus:border-[#11231e] focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="mt-6 w-full rounded-full bg-[#11231e] py-3.5 text-sm font-semibold text-[#FDECE2] transition hover:bg-[#2A3F38]"
              >
                Request Custom Quote
              </button>
            </form>
          </div>

          {/* Right: Submitted Requests Tracker */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
              <h2 className="font-serif text-2xl font-bold text-[#11231e]">
                How Custom Orders Work
              </h2>
              <ol className="mt-4 space-y-3 text-sm text-[#5C6B66]">
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#11231e] text-xs font-semibold text-[#FDECE2]">
                    1
                  </span>
                  <span>
                    Submit your idea, preferred yarn shades, and reference photo.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#11231e] text-xs font-semibold text-[#FDECE2]">
                    2
                  </span>
                  <span>
                    Our studio reviews the complexity & shares a custom price
                    quote.
                  </span>
                </li>
                <li className="flex gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#11231e] text-xs font-semibold text-[#FDECE2]">
                    3
                  </span>
                  <span>
                    Once confirmed, we hand-crochet your piece and ship it to
                    your door!
                  </span>
                </li>
              </ol>
            </div>

            <div className="rounded-3xl border border-[#E8CFC0] bg-[#FFF8F3] p-6">
              <h3 className="font-serif text-2xl font-bold text-[#11231e]">
                Your Custom Requests ({customRequests.length})
              </h3>

              {customRequests.length === 0 ? (
                <div className="mt-4 rounded-2xl border border-dashed border-[#E8CFC0] bg-white p-6 text-center text-sm text-[#5C6B66]">
                  <ImageIcon
                    size={26}
                    className="mx-auto text-[#6F4E37]/60"
                  />
                  <p className="mt-2">
                    No custom requests submitted yet. Fill out the form to get
                    started!
                  </p>
                </div>
              ) : (
                <div className="mt-4 max-h-[460px] space-y-3 overflow-y-auto pr-1">
                  {customRequests.map((req) => (
                    <div
                      key={req.id}
                      className="rounded-2xl border border-[#E8CFC0] bg-white p-4"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="text-xs font-semibold text-[#6F4E37]">
                            {req.id} • {req.date}
                          </p>
                          <p className="font-serif text-lg font-bold text-[#11231e]">
                            {req.itemType}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#11231e] px-3 py-1 text-[11px] font-medium text-[#FDECE2]">
                          <Clock size={11} />
                          {req.status}
                        </span>
                      </div>

                      {req.referenceImage && (
                        <img
                          src={req.referenceImage}
                          alt="Reference"
                          className="mt-2.5 h-20 w-20 rounded-xl border border-[#E8CFC0] object-cover"
                        />
                      )}

                      <p className="mt-2 text-xs text-[#5C6B66]">
                        Colors: {req.colors} • Size: {req.size}
                      </p>
                      <p className="mt-1 line-clamp-2 text-xs text-[#11231e]">
                        {req.description}
                      </p>

                      {(req.quotedPrice || req.adminReply) && (
                        <div className="mt-3 rounded-xl bg-[#FDECE2]/70 p-3 text-xs">
                          {req.quotedPrice && (
                            <p className="font-semibold text-[#11231e]">
                              Quoted Price: ₹{req.quotedPrice}
                            </p>
                          )}
                          {req.adminReply && (
                            <p className="mt-0.5 text-[#5C6B66]">
                              Studio Note: {req.adminReply}
                            </p>
                          )}

                          {req.status === "Awaiting Customer Approval" && (
                            <div className="mt-3 border-t border-[#E8CFC0] pt-2.5">
                              <p className="font-medium text-[#11231e]">
                                Is this quoted price okay? Confirm so we can
                                start crafting:
                              </p>
                              <div className="mt-2 flex flex-wrap gap-2">
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCustomRequest(
                                      req.id,
                                      {
                                        status: "Customer Approved",
                                        customerConfirmed: true,
                                      },
                                      "Quote confirmed! Studio can now start crafting."
                                    )
                                  }
                                  className="rounded-full bg-[#11231e] px-3.5 py-1.5 text-[11px] font-semibold text-[#FDECE2] hover:bg-[#2A3F38]"
                                >
                                  Yes, Confirm Quote
                                </button>
                                <button
                                  type="button"
                                  onClick={() =>
                                    updateCustomRequest(
                                      req.id,
                                      {
                                        status: "Revision Requested",
                                        customerConfirmed: false,
                                      },
                                      "Requested a quote revision from studio."
                                    )
                                  }
                                  className="rounded-full border border-[#11231e] bg-white px-3.5 py-1.5 text-[11px] font-semibold text-[#11231e] hover:bg-[#F5DFD2]"
                                >
                                  Request Change
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      )}

                      {req.status === "Completed" && !req.shippingDetails && (
                        <CustomShippingForm
                          req={req}
                          defaultName={user?.name}
                          onSave={updateCustomRequest}
                        />
                      )}

                      {req.shippingDetails && (
                        <div className="mt-3 rounded-xl border border-[#E8CFC0] bg-[#FFF8F3] p-3 text-xs">
                          <p className="flex items-center gap-1 font-semibold text-[#11231e]">
                            <MapPin size={13} className="text-[#6F4E37]" />
                            Shipping To: {req.shippingDetails.fullName} (
                            {req.shippingDetails.phone})
                          </p>
                          <p className="mt-0.5 text-[#5C6B66]">
                            {req.shippingDetails.address},{" "}
                            {req.shippingDetails.city} -{" "}
                            {req.shippingDetails.pincode}
                          </p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomOrderPage;
