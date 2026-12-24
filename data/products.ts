export interface Product {
  id: string;
  name: string;
  price: string;
  bestFor: string;
  affiliateUrl: string;
  pros: string[];
}

export const products: Product[] = [
  {
    id: "freetaxusa",
    name: "FreeTaxUSA",
    price: "$0 Federal / $14.99 State",
    bestFor: "Budget-conscious drivers",
    affiliateUrl: "#",
    pros: ["Free federal filing with Schedule C", "No upsells or hidden charges"],
  },
  {
    id: "turbotax",
    name: "TurboTax Self-Employed",
    price: "$120+ Federal + State",
    bestFor: "First-time filers wanting guidance",
    affiliateUrl: "#",
    pros: ["Step-by-step interview format", "Audit defense included"],
  },
  {
    id: "taxslayer",
    name: "TaxSlayer Self-Employed",
    price: "$55 Federal + State",
    bestFor: "Experienced filers on mid-range budget",
    affiliateUrl: "#",
    pros: ["Lowest flat price for full self-employment support"],
  },
];