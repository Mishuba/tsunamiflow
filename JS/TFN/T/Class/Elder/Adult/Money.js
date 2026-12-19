import { TsDomCanvas } from "./Teen/Child/Canvas.js";

export class StripeDonation extends TsDomCanvas {
    #stripePublicKey = "pk_live_51LEZXZDEt62FFVusTpTno0riC4cY20IoRtuiM2UnA3AHUdwAAxRj3qaev1RUwonD1pSzOOLmDYUXg9NiOBngYfUy005Tw1msUZ";
    #backendUrl = "https://world.tsunamiflow.club";
    static #stripePromise = null;

    stripe = null;
    cardElement = null;
    customerId = localStorage.getItem("stripeCustomerId") || null;
    queue = []; // Offline/retry queue
    transport = "xml"; // default

    constructor(options = {}) {
        super(options);
        if (options.stripePublicKey) {
            this.#stripePublicKey = options.stripePublicKey;
        }
        if (options.backendUrl) {
            this.#backendUrl = options.backendUrl;
        }
    }

    // Load Stripe JS once
    async loadTFMoney() {
        if (window.Stripe) return window.Stripe;
        if (!StripeDonation.#stripePromise) {
            StripeDonation.#stripePromise = new Promise((resolve, reject) => {
                const script = document.createElement("script");
                script.src = "https://js.stripe.com/v3";
                script.onload = () => resolve(window.Stripe);
                script.onerror = reject;
                document.head.appendChild(script);
            });
        }
        return StripeDonation.#stripePromise;
    }

    async initMoney() {
        await this.loadTFMoney();
        this.stripe = Stripe(this.#stripePublicKey);
    }

    mountCard(elementId, customStyle = {}) {
        if (!this.stripe) throw new Error("Stripe not initialized");
        if (this.cardElement) this.cardElement.unmount();

        const defaultStyle = {
            base: {
                color: "#f1f5f9",
                fontFamily: "system-ui, -apple-system, sans-serif",
                fontSmoothing: "antialiased",
                fontSize: "15px",
                iconColor: "#00b4d8",
                "::placeholder": {
                    color: "#6b7280",
                },
            },
            invalid: {
                color: "#ff4d6d",
                iconColor: "#ff4d6d",
            },
        };

        const elements = this.stripe.elements();
        this.cardElement = elements.create("card", {
            style: {
                ...defaultStyle,
                ...customStyle,
                base: {
                    ...defaultStyle.base,
                    ...customStyle.base,
                },
                invalid: {
                    ...defaultStyle.invalid,
                    ...customStyle.invalid,
                },
            },
        });

        this.cardElement.mount(`#${elementId}`);

        if (elementId === "TfDonation") {
            this.cardElement.on("change", (event) => {
                const errorEl = document.getElementById("TfDonationErrors");
                if (errorEl) {
                    errorEl.textContent = event.error ? event.error.message : "";
                }
            });
        }
    }

    async donate(amount, currency = "usd", saveCustomer = true, email = null, metadata = {}) {
        if (!this.stripe || !this.cardElement) throw new Error("Stripe not ready");

        this.emit("loading", true);
        try {
            const payload = this.tycadome(
                "payment" + this.customerId,
                "stripe.payment",
                "createPaymentIntent",
                {
                    worker: "none"
                },
                {

                },
                "async",
                {
                    amount: Math.round(amount * 100),
                    currency,
                    saveCustomer,
                    email,
                    metadata,
                    customerId: this.customerId
                }
            );

            const response = await this.requestWorld(
                "POST",
                false,
                payload,
                { "Content-Type": "application/json", "X-Request-Type": "stripe.payment" },
                "xml"
            );
            const parsed = typeof response === "string" ? JSON.parse(response) : response;
            const clientSecret = parsed.clientSecret;

            const result = await this.stripe.confirmCardPayment(clientSecret, {
                payment_method: { card: this.cardElement }
            });
            if (result.error) throw result.error;

            this.emit("success", result);
            return result;
        } catch (err) {
            this.emit("error", err);
            throw err;
        } finally {
            this.emit("loading", false);
        }
    }

    async subscribe(email, priceId, saveCustomer = true, metadata = {}, options = {}) {
        if (!this.stripe || !this.cardElement) throw new Error("Stripe not ready");
        if (!email) throw new Error("Email required");

        this.emit("loading", true);
        try {
            const payload = this.tycadome(
                "id",
                "money",
                "stripe.substription",
                {
                    worker: "none",
                },
                {
                    priority: "low",
                },
                "async",
                {
                    action: "createSubscription",
                    email,
                    priceId,
                    saveCustomer,
                    metadata,
                    ...options
                }
            );
            if (this.customerId) payload.id = this.customerId;

            const data = await this.requestWorld("POST", false, payload, "application/json", "xml");
            const { clientSecret, subscriptionId, customerId, status } = data;

            if (saveCustomer && customerId) {
                this.customerId = customerId;
                localStorage.setItem("stripeCustomerId", customerId);
            }

            if (!clientSecret) {
                const result = { status: status || "active", message: "No payment required", subscriptionId };
                this.emit("success", result);
                return result;
            }

            const result = await this.stripe.confirmCardPayment(clientSecret, {
                payment_method: { card: this.cardElement }
            });
            if (result.error) {
                if (options.autoRetry !== false) this.queue.push(payload);
                throw result.error;
            }

            this.emit("success", result);
            return result;
        } catch (err) {
            this.emit("error", err);
            throw err;
        } finally {
            this.emit("loading", false);
        }
    }

    async cancelSubscription(subscriptionId, atPeriodEnd = true) {
        if (!subscriptionId) throw new Error("Subscription ID required");
        const payload = { action: "cancelSubscription", subscriptionId, atPeriodEnd };
        try {
            const result = await this.request(payload);
            this.emit("success", result);
            return result;
        } catch (err) {
            this.emit("error", err);
            throw err;
        }
    }

    async updateSubscription(subscriptionId, updates = {}) {
        if (!subscriptionId) throw new Error("Subscription ID required");
        const payload = { action: "updateSubscription", subscriptionId, updates };
        try {
            const result = await this.request(payload);
            this.emit("success", result);
            return result;
        } catch (err) {
            this.emit("error", err);
            throw err;
        }
    }

    destroyCard() {
        if (this.cardElement) {
            this.cardElement.unmount();
            this.cardElement = null;
        }
    }

    async flushQueue() {
        while (this.queue.length) {
            const data = this.queue.shift();
            try { await this.request(data); } catch { this.queue.push(data); break; }
        }
    }
}
