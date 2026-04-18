import { lazy } from "react";
import { TraverseRoutes, ProtectedRoute } from "../../route";
import { Elements } from "@stripe/react-stripe-js";
import { loadStripe } from "@stripe/stripe-js";

const Shipping = lazy(() => import("./shipping"));
const OrderSummary = lazy(() => import("./order-summary"));
const Payment = lazy(() => import("./payment"));
const OrderSuccess = lazy(() => import("./order-success"));

const stripeKey =
  "pk_test_51SpkLh1rWPSKOgoKE8PhGbej5HqcniVWXPcOAIUEvKwIHzYewmyZeycCotExVfwD0Tx0rc3sMIseXStIpndNLeE400yGo1tixT";

const stripePromise = loadStripe(stripeKey);

const routes = [
  {
    path: "shipping",
    element: (
      <ProtectedRoute>
        {" "}
        <Shipping />{" "}
      </ProtectedRoute>
    ),
  },

  {
    path: "summary",
    element: (
      <ProtectedRoute>
        {" "}
        <OrderSummary />{" "}
      </ProtectedRoute>
    ),
  },

  {
    path: "payment",
    element: (
      <Elements stripe={stripePromise}>
        {" "}
        <ProtectedRoute>
          {" "}
          <Payment />{" "}
        </ProtectedRoute>{" "}
      </Elements>
    ),
  },

  {
    path: "success",
    element: (
      <ProtectedRoute>
        {" "}
        <OrderSuccess />{" "}
      </ProtectedRoute>
    ),
  },
];

const CheckoutModule = () => <TraverseRoutes routes={routes} />;

export default CheckoutModule;
