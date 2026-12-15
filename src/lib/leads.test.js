import { saveLead } from "./leads";

beforeEach(() => { global.fetch = vi.fn(); });

test("accepts a successful persisted ID", async () => {
  fetch.mockResolvedValue({ok:true,json:async()=>({success:true,id:"a".repeat(32),created:true})});
  await expect(saveLead({name:"Test"})).resolves.toMatchObject({id:"a".repeat(32)});
});

test.each([
  {ok:false,status:503,json:async()=>({success:false})},
  {ok:true,json:async()=>({success:true})},
  {ok:true,json:async()=>({success:false,id:"a".repeat(32)})},
  {ok:true,json:async()=>{throw new SyntaxError("Unexpected token");}},
])("rejects failure, malformed response or missing ID", async (response) => {
  fetch.mockResolvedValue(response);
  await expect(saveLead({})).rejects.toThrow();
});
