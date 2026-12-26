export type Product = {
  id: string;
  name: string;
  price: string;
  bestFor: string;
  pros: string[];
  affiliateUrl: string;
};

// =====================================================================
// THIS FILE IS WHERE YOUR COMMISSIONS TURN ON.
//
// Right now each affiliateUrl points to the official site = NO tracking
// = NO commission. Once your affiliate accounts are approved, replace
// each affiliateUrl with YOUR unique tracking link:
//
//   FreeTaxUSA + TurboTax  ->  CJ Affiliate   (cj.com)
//   TaxSlayer              ->  ShareASale     (shareasale.com)
//   H&R Block              ->  FlexOffers     (flexoffers.com)
//
// In each dashboard: "Get Links" / "Create a Link" -> paste the retailer
// URL -> copy the generated tracking link -> paste it below.
// Every "Check price" button on the site updates automatically.
//
// Prices are approximate - verify on each official site before launch.
// =====================================================================

export const products: Product[] = [
  {
    id: "freetaxusa",
    name: "FreeTaxUSA",
    price: "Federal $0 + State ~$15",
    bestFor: "Budget filers with 1099 income",
    pros: [
      "Free federal filing, includes Schedule C",
      "Handles 1099-NEC and 1099-K income",
      "Low flat state fee",
    ],
    affiliateUrl: "https://www.freetaxusa.com/", // REPLACE with your CJ tracking link
  },
  {
    id: "turbotax",
    name: "TurboTax Self-Employed",
    price: "from ~$129",
    bestFor: "First-time filers who want hand-holding",
    pros: [
      "Guided interview-style flow",
      "Gig-worker expense finder",
      "Expert-help add-ons available",
    ],
    affiliateUrl: "https://turbotax.intuit.com/", // REPLACE with your CJ tracking link
  },
  {
    id: "taxslayer",
    name: "TaxSlayer Self-Employed",
    price: "~$47",
    bestFor: "Confident filers who want value",
    pros: [
      "Low flat price",
      "Full Schedule C support",
      "US-based support",
    ],
    affiliateUrl: "https://www.taxslayer.com/", // REPLACE with your ShareASale tracking link
  },
  {
    id: "hrblock",
    name: "H&R Block Online",
    price: "from ~$85",
    bestFor: "People who want a human backup",
    pros: [
      "Physical offices if you get stuck",
      "Solid self-employment tier",
      "Frequent discounts",
    ],
    affiliateUrl: "https://www.hrblock.com/", // REPLACE with your FlexOffers tracking link
  },
];