import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl, type TransactionInput } from "@shared/routes";
import { type TransactionWithCustomer, type DashboardStats } from "@shared/schema";

export function useTransactions(customerId?: number) {
  return useQuery({
    queryKey: [api.transactions.list.path, customerId],
    queryFn: async () => {
      // Use URLSearchParams for query parameters properly
      const url = new URL(api.transactions.list.path, window.location.origin);
      if (customerId) {
        url.searchParams.append("customerId", customerId.toString());
      }
      
      const res = await fetch(url.toString(), { credentials: "include" });
      if (!res.ok) throw new Error("فشل في جلب العمليات");
      return api.transactions.list.responses[200].parse(await res.json()) as TransactionWithCustomer[];
    },
  });
}

export function useCreateTransaction() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: TransactionInput) => {
      const res = await fetch(api.transactions.create.path, {
        method: api.transactions.create.method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
        credentials: "include",
      });
      
      if (!res.ok) {
        if (res.status === 400) {
          const error = api.transactions.create.responses[400].parse(await res.json());
          throw new Error(error.message);
        }
        throw new Error("فشل في إنشاء العملية");
      }
      return api.transactions.create.responses[201].parse(await res.json());
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.transactions.list.path] });
      queryClient.invalidateQueries({ queryKey: [api.customers.list.path] }); // Balances change
      queryClient.invalidateQueries({ queryKey: [api.stats.get.path] });
    },
  });
}

export function useStats() {
  return useQuery({
    queryKey: [api.stats.get.path],
    queryFn: async () => {
      const res = await fetch(api.stats.get.path, { credentials: "include" });
      if (!res.ok) throw new Error("فشل في جلب الإحصائيات");
      return api.stats.get.responses[200].parse(await res.json()) as DashboardStats;
    },
  });
}
