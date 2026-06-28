import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
// app.post(
//   "/webhook",
//   express.raw({ type: "application/json" }),
//   (req, res) => {
//     const sig = req.headers["stripe-signature"];

//     let event;

//     try {
//       event = stripe.webhooks.constructEvent(
//         req.body,
//         sig,
//         endpointSecret
//       );
//     } catch (err) {
//       console.log(err.message);

//       return res.status(400).send(`Webhook Error: ${err.message}`);
//     }

//     switch (event.type) {
//       case "checkout.session.completed":

//         const session = event.data.object;

//         console.log("Payment Successful");
//         console.log(session.id);
//         console.log(session.amount_total);
//         console.log(session.customer_email);

//         // Save order to database
//         // Update inventory
//         // Send confirmation email

//         break;

//       case "payment_intent.payment_failed":

//         console.log("Payment Failed");

//         break;

//       default:
//         console.log(event.type);
//     }

//     res.json({
//       received: true,
//     });
//   }
// );
