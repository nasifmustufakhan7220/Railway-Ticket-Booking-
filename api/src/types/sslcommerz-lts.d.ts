declare module "sslcommerz-lts" {
  type SSLCommerzInitResponse = {
    GatewayPageURL?: string;
    [key: string]: unknown;
  };

  type SSLCommerzPaymentInstance = {
    init: (data: Record<string, unknown>) => Promise<SSLCommerzInitResponse>;
  };

  type SSLCommerzPaymentConstructor = new (
    storeId: string | undefined,
    storePassword: string | undefined,
    live?: boolean
  ) => SSLCommerzPaymentInstance;

  const SSLCommerzPayment: SSLCommerzPaymentConstructor;
  export default SSLCommerzPayment;
}
