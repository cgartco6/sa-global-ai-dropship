export interface Product {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description_factual: string;
  price_zar: number;
  image_url: string | null;
  local_ship: boolean;
  compliance_flags: string[];
  trend_score: number;
  status: 'active' | 'draft' | 'archived';
  created_at: string;
  updated_at: string;
}

export interface Order {
  id: string;
  customer_name: string;
  customer_email: string;
  customer_phone: string;
  total_zar: number;
  payment_method: 'payfast' | 'eft' | 'stripe' | 'paypal';
  status: 'pending_payment' | 'paid' | 'sent_to_supplier' | 'shipped' | 'cancelled';
  items: unknown;
  bank_reference?: string;
  paid_at?: string;
  created_at: string;
}

export interface AgentLog {
  id: string;
  agent: string;
  status: 'ok' | 'error';
  message: string;
  metadata: unknown;
  created_at: string;
}
