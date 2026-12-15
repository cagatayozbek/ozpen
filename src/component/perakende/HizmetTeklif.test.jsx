import { fireEvent, render, screen } from "@testing-library/react";
import { HelmetProvider } from "react-helmet-async";
import { MemoryRouter, Route, Routes, Link } from "react-router-dom";
import HizmetTeklif from "./HizmetTeklif";
import { saveLead } from "../../lib/leads";
vi.mock("../../lib/leads", async () => ({ ...(await vi.importActual("../../lib/leads")), saveLead:vi.fn()}));
vi.mock("../../lib/measurement", () => ({readConsent:()=>({analytics:false,ads:false}),campaignSource:()=>({}),trackSavedLead:vi.fn()}));

beforeEach(() => vi.clearAllMocks());
test.each([
  ["pvc", "PVC Pencere", /Ankara’da PVC Pencere Yenileme/],
  ["balkon", "Cam Balkon", /Ankara Cam Balkon/],
])("%s page submits its selected service to the backend", async (type, service, heading) => {
  saveLead.mockResolvedValue({success:true,id:"abcdef0123456789abcdef0123456789",created:true});
  render(<HelmetProvider><MemoryRouter><HizmetTeklif type={type} /></MemoryRouter></HelmetProvider>);
  expect(screen.getByRole("heading", {level:1, name:heading})).toBeInTheDocument();
  expect(screen.getByLabelText(/Hangi Hizmeti/)).toHaveValue(service);
  fireEvent.change(screen.getByLabelText(/Adınız Soyadınız/), {target:{value:"Test"}});
  fireEvent.change(screen.getByLabelText(/Telefon Numaranız/), {target:{value:"05550000000"}});
  fireEvent.change(screen.getByLabelText(/Adresiniz/), {target:{value:"Ankara"}});
  fireEvent.click(screen.getByRole("checkbox"));
  fireEvent.submit(screen.getByRole("form"));
  await screen.findByRole("status");
  expect(saveLead).toHaveBeenCalledWith(expect.objectContaining({service}));
});

test("switching service routes resets the form", () => {
  render(<HelmetProvider><MemoryRouter initialEntries={["/pvc"]}>
    <Link to="/balkon">Diğer hizmet</Link>
    <Routes><Route path="/pvc" element={<HizmetTeklif type="pvc" />} /><Route path="/balkon" element={<HizmetTeklif type="balkon" />} /></Routes>
  </MemoryRouter></HelmetProvider>);
  fireEvent.change(screen.getByLabelText(/Adınız Soyadınız/), {target:{value:"Test"}});
  fireEvent.click(screen.getByRole("link", {name:"Diğer hizmet"}));
  expect(screen.getByLabelText(/Hangi Hizmeti/)).toHaveValue("Cam Balkon");
  expect(screen.getByLabelText(/Adınız Soyadınız/)).toHaveValue("");
});
