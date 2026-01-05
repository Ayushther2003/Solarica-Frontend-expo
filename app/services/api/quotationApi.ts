import axiosClient from "./axiosClient";

export const QuotationApi = {
  getQuotations: () => axiosClient.get("/quotations"),
  createQuotation: (data: any) => axiosClient.post("/quotations", data),
};
