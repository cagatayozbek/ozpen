import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import HizmetTeklif from "./HizmetTeklif";
import { saveLead } from "../../lib/leads";
import { trackSavedLead } from "../../lib/measurement";

vi.mock("../../lib/leads", async () => ({ ...(await vi.importActual("../../lib/leads")), saveLead: vi.fn() }));
vi.mock("../../lib/measurement", () => ({ readConsent: () => ({analytics:false, ads:false}), campaignSource: () => ({}), trackSavedLead: vi.fn() }));
const id = "abcdef0123456789abcdef0123456789";
function setup(service = "Cam Balkon") {
  render(<MemoryRouter><HizmetTeklif type="ev" /></MemoryRouter>);
  fireEvent.change(screen.getByLabelText(/Adınız Soyadınız/), { target: { value: "Örnek Müşteri" } });
  fireEvent.change(screen.getByLabelText(/Telefon Numaranız/), { target: { value: "05550000000" } });
  fireEvent.change(screen.getByLabelText(/Adresiniz/), { target: { value: "Çankaya / Örnek" } });
  if (service) fireEvent.change(screen.getByLabelText(/Hangi Hizmeti/), { target: { value: service } });
  fireEvent.click(screen.getByRole("checkbox"));
}
beforeEach(() => vi.clearAllMocks());
afterEach(() => window.history.replaceState(null, "", "/"));

test("a catalog quote preserves the model and the customer's note", async () => {
  window.history.replaceState(null, "", "/perakende?model=revotech-gold#teklif-formu");
  saveLead.mockResolvedValue({ success: true, id });
  setup(null);
  expect(screen.getByLabelText(/Hangi Hizmeti/)).toHaveValue("PVC Pencere");
  fireEvent.change(screen.getByLabelText(/Notunuz/), { target: { value: "İki pencere" } });
  fireEvent.submit(screen.getByRole("form"));
  await screen.findByRole("status");
  expect(saveLead).toHaveBeenCalledWith(expect.objectContaining({
    service: "PVC Pencere", note: "Model: Winsa Revotech Gold\nİki pencere",
  }));
});

test("a door request ignores an unknown model in the URL", async () => {
  window.history.replaceState(null, "", "/perakende?model=unknown");
  saveLead.mockResolvedValue({ success: true, id });
  setup("PVC Kapı");
  fireEvent.submit(screen.getByRole("form"));
  await screen.findByRole("status");
  expect(saveLead).toHaveBeenCalledWith(expect.objectContaining({ service: "PVC Kapı", note: "" }));
});

test("shows success and measures only after the server confirms a stored lead", async () => {
  let resolve;
  saveLead.mockReturnValue(new Promise((done) => { resolve = done; }));
  setup();
  fireEvent.submit(screen.getByRole("form"));
  fireEvent.submit(screen.getByRole("form"));
  expect(screen.queryByRole("alert")).toBeNull();
  expect(saveLead).toHaveBeenCalledTimes(1);
  expect(trackSavedLead).not.toHaveBeenCalled();
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Kaydediliyor…" })).toBeDisabled();
  resolve({ success: true, id, created: true });
  await screen.findByRole("status");
  expect(screen.getByRole("status")).toHaveTextContent(id);
  expect(saveLead.mock.calls[0][0]).toMatchObject({name:"Örnek Müşteri", district:"Çankaya / Örnek", service:"Cam Balkon", analytics_consent:false, ads_consent:false, attribution:{}});
  expect(trackSavedLead).toHaveBeenCalledWith(id, "Cam Balkon");
  expect(screen.getByRole("link", {name:"WhatsApp’ı Aç"})).toHaveAttribute("href", expect.stringContaining(id));
});

test("keeps input after failure and retries with the same idempotency key", async () => {
  saveLead.mockRejectedValueOnce(new Error("Bağlantı kurulamadı"));
  saveLead.mockResolvedValueOnce({ success:true, id, created:false });
  setup();
  fireEvent.submit(screen.getByRole("form"));
  await screen.findByRole("alert");
  expect(screen.queryByRole("status")).not.toBeInTheDocument();
  expect(trackSavedLead).not.toHaveBeenCalled();
  expect(screen.getByLabelText(/Adınız Soyadınız/)).toHaveValue("Örnek Müşteri");
  fireEvent.submit(screen.getByRole("form"));
  await waitFor(() => expect(trackSavedLead).toHaveBeenCalledTimes(1));
  expect(saveLead.mock.calls[0][0].request_key).toBe(saveLead.mock.calls[1][0].request_key);
});

test("does not submit without required information acknowledgement", () => {
  setup();
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.submit(screen.getByRole("form"));
  expect(saveLead).not.toHaveBeenCalled();
});
