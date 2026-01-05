import axiosClientLeads from "./axiosClientLeads";

export interface LeadPayload {
  companyName: string;
  name: string;
  phone: string;
  email?: string;
  // add more fields if your API needs them
}

export const LeadsApi = {
  getLeads: () => axiosClientLeads.get("/leads"),

  createLead: (data: LeadPayload) =>
    axiosClientLeads.post("/leads", data),
};
