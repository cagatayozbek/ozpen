import { routes } from "./routes";
import { pageSchema } from "./schema";

const productRoutes = routes.filter((r) => r.product);

test("there are product pages to check", () => {
  expect(productRoutes.length).toBeGreaterThan(0);
});

test.each(productRoutes.map((r) => [r.path, r]))("%s describes the product as a service of the business", (_, route) => {
  const graph = pageSchema(route)["@graph"];
  const service = graph.find((node) => node["@type"] === "Service");
  const business = graph.find((node) => node["@type"] === "HomeAndConstructionBusiness");
  expect(service.name).toBe(route.product.name);
  expect(service.provider["@id"]).toBe(business["@id"]);
});

// Google, offers/review/aggregateRating taşımayan Product'ı kritik hata sayar.
test.each(routes.map((r) => [r.path, r]))("%s has no Product without offers, review or aggregateRating", (_, route) => {
  const invalid = pageSchema(route)["@graph"].filter(
    (node) => node["@type"] === "Product" && !node.offers && !node.review && !node.aggregateRating,
  );
  expect(invalid).toEqual([]);
});
