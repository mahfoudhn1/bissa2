export const API_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000/api";

export type ApiUser = {
  id: number;
  name: string;
  email: string;
  organization: string;
  plan: string;
};

export type AuthResponse = {
  token: string;
  user: ApiUser;
};

export type Impact = {
  points: number;
  valorized_tons: number;
  carbon_saved_kg: number;
  sorting_index: number;
  circularity: number;
  next_collection: string | null;
};

export type CollectionStatus = "valorise" | "transit" | "expertise";

export type NewCollectionInput = {
  collected_on: string;
  material: string;
  weight_kg: number;
  status: CollectionStatus;
};

export type CollectionRecord = {
  id: number;
  reference: string;
  collected_on: string;
  material: string;
  weight_kg: number;
  status: CollectionStatus;
  status_label: string;
  created_at: string;
};

export type DashboardData = {
  impact: Impact;
  recent_collections: CollectionRecord[];
};

export type Paginated<T> = {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
};

export type CollectionStats = {
  total: number;
  total_weight_kg: number;
  valorized: number;
  in_transit: number;
  expertise: number;
};

export type CollectionFilters = {
  status: CollectionStatus | "";
  search: string;
};

export type CollectionQuery = CollectionFilters & {
  page?: number;
  page_size?: number;
  ordering?: string;
  collected_from?: string;
  collected_to?: string;
};

export class ApiError extends Error {
  status: number;

  constructor(message: string, status: number) {
    super(message);
    this.name = "ApiError";
    this.status = status;
  }
}

function flattenErrors(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (Array.isArray(value)) return value.flatMap(flattenErrors);
  if (value && typeof value === "object") {
    return Object.values(value).flatMap(flattenErrors);
  }
  return [];
}

async function apiFetch<T>(
  path: string,
  options: RequestInit = {},
  token?: string
): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string> | undefined),
  };

  if (token) {
    headers.Authorization = `Token ${token}`;
  }

  let response: Response;
  try {
    response = await fetch(`${API_URL}${path}`, { ...options, headers });
  } catch {
    throw new ApiError(
      "Impossible de joindre l'API Bissa. Vérifiez que le serveur Django est démarré.",
      0
    );
  }

  if (response.status === 204) {
    return undefined as T;
  }

  const payload = await response.json().catch(() => null);

  if (!response.ok) {
    const message =
      flattenErrors(payload).join(" ") || "Une erreur est survenue.";
    throw new ApiError(message, response.status);
  }

  return payload as T;
}

export const api = {
  login: (email: string, password: string) =>
    apiFetch<AuthResponse>("/auth/login/", {
      method: "POST",
      body: JSON.stringify({ email, password }),
    }),

  register: (payload: {
    name: string;
    email: string;
    password: string;
    organization?: string;
  }) =>
    apiFetch<AuthResponse>("/auth/register/", {
      method: "POST",
      body: JSON.stringify(payload),
    }),

  logout: (token: string) =>
    apiFetch<void>("/auth/logout/", { method: "POST" }, token),

  dashboard: (token: string) =>
    apiFetch<DashboardData>("/dashboard/", {}, token),

  collections: (token: string, query: CollectionQuery = { status: "", search: "" }) => {
    const params = new URLSearchParams();

    Object.entries(query).forEach(([key, value]) => {
      if (value !== undefined && value !== null && value !== "") {
        params.set(key, String(value));
      }
    });

    const suffix = params.toString();

    return apiFetch<Paginated<CollectionRecord>>(
      `/collections/${suffix ? `?${suffix}` : ""}`,
      {},
      token
    );
  },

  collectionStats: (token: string) =>
    apiFetch<CollectionStats>("/collections/stats/", {}, token),

  createCollection: (token: string, payload: NewCollectionInput) =>
    apiFetch<CollectionRecord>(
      "/collections/",
      { method: "POST", body: JSON.stringify(payload) },
      token
    ),
};
