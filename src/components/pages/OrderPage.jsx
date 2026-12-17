import { useState } from "react";
import { deals } from "../../data/deals.js";
import { sitePath } from "../../utils/sitePaths.js";

const shippingFee = 200;
const businessWhatsapp = "923291201634";
const customerDetailsKey = "heaven-silk-order-details";

const emptyDetails = {
  fullName: "",
  email: "",
  phone: "",
  address: "",
  city: "",
  province: "",
  postalCode: "",
};

const fieldClassName =
  "mt-2 w-full rounded-xl border border-stone-300 bg-white px-4 py-3 text-sm text-stone-900 outline-none transition placeholder:text-stone-400 focus:border-logo-orange focus:ring-2 focus:ring-orange-100";

function readSavedDetails() {
  try {
    const storedDetails = window.localStorage.getItem(customerDetailsKey);
    if (!storedDetails) return { details: emptyDetails, error: "" };

    const parsedDetails = JSON.parse(storedDetails);
    if (!parsedDetails || typeof parsedDetails !== "object") {
      throw new Error("Saved customer details are not valid.");
    }

    return {
      details: { ...emptyDetails, ...parsedDetails },
      error: "",
    };
  } catch {
    return {
      details: emptyDetails,
      error:
        "Saved details could not be read from this browser. You can still enter your information below.",
    };
  }
}

function formatPrice(amount) {
  return `Rs. ${amount.toLocaleString("en-PK")}`;
}

function FormField({ children, label, name, ...inputProps }) {
  return (
    <label className="block text-sm font-semibold text-stone-800" htmlFor={name}>
      {label} <span className="text-logo-orange" aria-hidden="true">*</span>
      {children ? (
        children
      ) : (
        <input
          className={fieldClassName}
          id={name}
          name={name}
          required
          {...inputProps}
        />
      )}
    </label>
  );
}

export default function OrderPage() {
  const [savedData] = useState(readSavedDetails);
  const [details, setDetails] = useState(savedData.details);
  const [quantity, setQuantity] = useState(1);
  const [rememberDetails, setRememberDetails] = useState(
    Object.values(savedData.details).some(Boolean),
  );
  const [storageMessage, setStorageMessage] = useState(savedData.error);
  const [selectedDeal, setSelectedDeal] = useState(() => {
    const requestedDeal = Number(
      new URLSearchParams(window.location.search).get("deal"),
    );
    return deals.find((deal) => deal.orderId === requestedDeal) ?? deals[0];
  });

  const subtotal = selectedDeal.amount * quantity;
  const total = subtotal + shippingFee;

  function updateDetail(event) {
    setDetails((currentDetails) => ({
      ...currentDetails,
      [event.target.name]: event.target.value,
    }));
  }

  function updateQuantity(change) {
    setQuantity((currentQuantity) => Math.max(1, currentQuantity + change));
  }

  function placeOrder(event) {
    event.preventDefault();
    setStorageMessage("");

    try {
      if (rememberDetails) {
        window.localStorage.setItem(
          customerDetailsKey,
          JSON.stringify(details),
        );
      } else {
        window.localStorage.removeItem(customerDetailsKey);
      }
    } catch {
      setStorageMessage(
        "Your details could not be saved in this browser. Uncheck the save option to continue without saving them.",
      );
      return;
    }

    const orderMessage = [
      "Hello Heaven Silk, I would like to place an order:",
      "",
      `${selectedDeal.name}: ${selectedDeal.productName}`,
      `Quantity: ${quantity}`,
      `Unit price: ${formatPrice(selectedDeal.amount)}`,
      `Subtotal: ${formatPrice(subtotal)}`,
      `Shipping fee: ${formatPrice(shippingFee)}`,
      `Total: ${formatPrice(total)}`,
      "",
      `Name: ${details.fullName}`,
      `Email: ${details.email}`,
      `Phone: ${details.phone}`,
      `Address: ${details.address}`,
      `City: ${details.city}`,
      `Province/region: ${details.province}`,
      `Postal code: ${details.postalCode}`,
    ].join("\n");

    window.location.assign(
      `https://wa.me/${businessWhatsapp}?text=${encodeURIComponent(orderMessage)}`,
    );
  }

  return (
    <>
      <section className="bg-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-6 px-6 py-10 sm:px-10 md:grid-cols-[1fr_auto] lg:px-14">
          <div className="animate-rise-in">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-logo-orange">
              Heaven Silk Skin Polish
            </p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-stone-900 sm:text-4xl">
              Place Your Order
            </h1>
            <p className="mt-3 text-stone-600">
              Fill in your details and continue to WhatsApp to confirm your
              purchase.
            </p>
          </div>
          <div className="hidden rounded-2xl border border-orange-200 bg-white p-2 shadow-sm transition-transform duration-300 hover:scale-105 md:block">
            <img
              alt={
                selectedDeal.imageAlt ??
                "Heaven Silk Skin Polish activator and powder set"
              }
              className="h-32 w-40 rounded-xl bg-white object-contain"
              height="4113"
              src={selectedDeal.image}
              width="4113"
            />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-6 pt-5 sm:px-10 lg:px-14">
        <nav aria-label="Breadcrumb" className="text-sm text-stone-600">
          <a className="font-medium transition-colors hover:text-logo-orange" href={`${sitePath()}#home`}>
            Home
          </a>
          <span aria-hidden="true" className="mx-2 text-stone-400">
            /
          </span>
          <span aria-current="page" className="font-semibold text-stone-900">
            Order
          </span>
        </nav>
      </div>

      <section
        aria-label="Order details and summary"
        className="mx-auto grid max-w-7xl items-start gap-6 px-6 py-7 sm:px-10 lg:grid-cols-[1.2fr_0.8fr] lg:px-14 lg:py-10"
      >
        <form className="space-y-5" id="order-form" onSubmit={placeOrder}>
          <fieldset className="animate-rise-in rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-7">
            <legend className="sr-only">Customer details</legend>
            <h2 className="flex items-center gap-3 text-lg font-bold text-stone-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-extrabold text-logo-orange">
                01
              </span>
              Customer Details
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <FormField
                autoComplete="name"
                label="Full Name"
                name="fullName"
                onChange={updateDetail}
                placeholder="Enter your full name"
                value={details.fullName}
              />
              <FormField
                autoComplete="email"
                label="Email Address"
                name="email"
                onChange={updateDetail}
                placeholder="you@example.com"
                type="email"
                value={details.email}
              />
              <div className="sm:col-span-2">
                <FormField
                  autoComplete="tel"
                  label="Phone Number"
                  name="phone"
                  onChange={updateDetail}
                  pattern="[0-9()+ -]{7,20}"
                  placeholder="03XX-XXXXXXX"
                  type="tel"
                  value={details.phone}
                />
              </div>
            </div>
          </fieldset>

          <fieldset
            className="animate-rise-in rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition-shadow duration-300 hover:shadow-md sm:p-7"
            style={{ animationDelay: "90ms" }}
          >
            <legend className="sr-only">Shipping address</legend>
            <h2 className="flex items-center gap-3 text-lg font-bold text-stone-900">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-extrabold text-logo-orange">
                02
              </span>
              Shipping Address
            </h2>
            <div className="mt-5 space-y-4">
              <FormField
                autoComplete="street-address"
                label="Address"
                name="address"
                onChange={updateDetail}
                placeholder="House number and street"
                value={details.address}
              />
              <FormField
                autoComplete="address-level2"
                label="City"
                name="city"
                onChange={updateDetail}
                placeholder="Your city"
                value={details.city}
              />
              <div className="grid gap-4 sm:grid-cols-[1.2fr_0.8fr]">
                <FormField label="Select Province" name="province">
                  <select
                    autoComplete="address-level1"
                    className={fieldClassName}
                    id="province"
                    name="province"
                    onChange={updateDetail}
                    required
                    value={details.province}
                  >
                    <option disabled value="">
                      Select province or region
                    </option>
                    <option>Punjab</option>
                    <option>Sindh</option>
                    <option>Khyber Pakhtunkhwa</option>
                    <option>Balochistan</option>
                    <option>Islamabad Capital Territory</option>
                    <option>Azad Jammu and Kashmir</option>
                    <option>Gilgit-Baltistan</option>
                  </select>
                </FormField>
                <FormField
                  autoComplete="postal-code"
                  inputMode="numeric"
                  label="Postal Code"
                  name="postalCode"
                  onChange={updateDetail}
                  placeholder="Enter postal code"
                  value={details.postalCode}
                />
              </div>
            </div>
            <label className="mt-5 flex cursor-pointer items-start gap-3 text-sm text-stone-600">
              <input
                checked={rememberDetails}
                className="mt-0.5 h-4 w-4 accent-logo-orange"
                onChange={(event) => setRememberDetails(event.target.checked)}
                type="checkbox"
              />
              <span>Save my information on this device for next time</span>
            </label>
          </fieldset>
        </form>

        <aside
          aria-labelledby="order-summary-heading"
          className="animate-rise-in overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition-shadow duration-300 hover:shadow-md lg:sticky lg:top-6"
          style={{ animationDelay: "160ms" }}
        >
          <div className="bg-logo-orange px-5 py-4 text-stone-950 sm:px-6">
            <h2
              className="flex items-center gap-3 text-lg font-bold"
              id="order-summary-heading"
            >
              <span aria-hidden="true">🛍</span>
              Order Summary
            </h2>
          </div>
          <div className="p-5 sm:p-6">
            <div className="flex gap-4">
              <img
                alt={selectedDeal.imageAlt ?? "Heaven Silk Skin Polish kit"}
                className="h-20 w-20 shrink-0 rounded-xl border border-stone-100 bg-stone-50 object-contain p-1"
                height="4113"
                src={selectedDeal.image}
                width="4113"
              />
              <div className="min-w-0 flex-1">
                <h3 className="font-bold text-stone-900">
                  {selectedDeal.productName}
                </h3>
                <p className="mt-1 text-xs leading-5 text-stone-500">
                  {selectedDeal.description}
                </p>
                <p className="mt-2 text-sm font-semibold text-stone-800">
                  {selectedDeal.name}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <span className="text-sm font-medium text-stone-600">
                Quantity
              </span>
              <div className="flex items-center rounded-full border border-stone-200">
                <button
                  aria-label="Remove one item"
                  className="h-10 w-10 rounded-full text-lg font-semibold text-stone-700 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
                  disabled={quantity === 1}
                  onClick={() => updateQuantity(-1)}
                  type="button"
                >
                  −
                </button>
                <span
                  aria-live="polite"
                  className="min-w-8 text-center text-sm font-semibold"
                >
                  {quantity}
                </span>
                <button
                  aria-label="Add one item"
                  className="h-10 w-10 rounded-full text-lg font-semibold text-stone-700 transition hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-40"
                  onClick={() => updateQuantity(1)}
                  type="button"
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-5 space-y-3 border-t border-stone-200 pt-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <span className="text-stone-600">
                  Subtotal · {quantity} × {selectedDeal.productName}
                </span>
                <span className="font-semibold text-stone-900">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex items-center justify-between gap-4">
                <span className="text-stone-600">Shipping Fee</span>
                <span className="font-semibold text-stone-900">
                  {formatPrice(shippingFee)}
                </span>
              </div>
            </div>

            <div
              aria-live="polite"
              className="mt-5 flex items-center justify-between gap-4 rounded-xl bg-orange-50 px-4 py-4"
            >
              <span className="font-bold text-stone-900">Total Amount</span>
              <span className="text-xl font-extrabold text-logo-orange">
                {formatPrice(total)}
              </span>
            </div>

            <button
              className="mt-5 w-full rounded-full bg-logo-orange px-5 py-4 text-base font-bold text-stone-950 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-logo-orange"
              form="order-form"
              type="submit"
            >
              Place Order <span aria-hidden="true" className="ml-1">→</span>
            </button>

            {storageMessage && (
              <p
                className="mt-4 rounded-xl bg-orange-50 p-3 text-sm text-stone-700"
                role="status"
              >
                {storageMessage}
              </p>
            )}
            <p className="mt-4 text-center text-xs leading-5 text-stone-500">
              Your order details open in WhatsApp so our team can confirm with
              you. No payment is taken on this page.
            </p>
          </div>
        </aside>
      </section>
    </>
  );
}
