import stripe from "stripe";
import uuid from "uuid/v4";

const _stripe = stripe(process.env.STRIPE_API_SECRET_KEY);

const stripePay = async (req, res) => {
  const { product, token } = req.body;
  console.log("data from frontend", token, product);
  const idempontencyKey = uuid();
  console.log("uuid generated key ==> ", idempontencyKey);
  return _stripe.customers
    .create({
      email: token.email,
      source: token.id,
    })
    .then((customer) => {
      _stripe.charges.create(
        {
          amount: 8 * 100,
          currency: "usd",
          customer: customer.id,
          receipt_email: token.email,
          description: "Buy Employee Profile",
          shipping: {
            name: token.card.name,
            address: {
              country: token.card.address_country,
            },
          },
        },
        { idempontencyKey }
      );
    })
    .then((result) => res.status(200).json(result))
    .catch((err) => console.log(err));
};

export default { stripePay };
