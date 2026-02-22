import { useMutation } from "@tanstack/react-query";
import { api, type InsertKycForm } from "@shared/routes";

export function useSubmitKyc() {
  return useMutation({
    mutationFn: async (data: InsertKycForm) => {
      const res = await fetch(api.kyc.create.path, {
        method: api.kyc.create.method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.message || 'Failed to submit KYC');
      }

      return res.json();
    }
  });
}
