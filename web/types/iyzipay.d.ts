// iyzipay SDK tip tanımlamaları
declare module 'iyzipay' {
  interface IyzipayConfig {
    apiKey: string;
    secretKey: string;
    uri: string;
  }

  interface CheckoutFormInitializeRequest {
    locale?: string;
    conversationId?: string;
    price: string;
    paidPrice: string;
    currency: string;
    basketId?: string;
    paymentGroup?: string;
    callbackUrl: string;
    enabledInstallments?: number[];
    buyer: {
      id: string;
      name: string;
      surname: string;
      gsmNumber?: string;
      email: string;
      identityNumber: string;
      registrationAddress?: string;
      ip?: string;
      city?: string;
      country?: string;
    };
    shippingAddress: {
      contactName: string;
      city: string;
      country: string;
      address: string;
    };
    billingAddress: {
      contactName: string;
      city: string;
      country: string;
      address: string;
    };
    basketItems: Array<{
      id: string;
      name: string;
      category1: string;
      category2?: string;
      itemType: string;
      price: string;
    }>;
  }

  interface CheckoutFormResult {
    status: string;
    errorCode?: string;
    errorMessage?: string;
    errorGroup?: string;
    locale?: string;
    systemTime?: number;
    conversationId?: string;
    token?: string;
    checkoutFormContent?: string;
    tokenExpireTime?: number;
    paymentPageUrl?: string;
  }

  interface CheckoutFormRetrieveRequest {
    locale?: string;
    conversationId?: string;
    token: string;
  }

  interface PaymentResult {
    status: string;
    errorCode?: string;
    errorMessage?: string;
    locale?: string;
    systemTime?: number;
    conversationId?: string;
    price?: number;
    paidPrice?: number;
    currency?: string;
    installment?: number;
    paymentId?: string;
    fraudStatus?: number;
    merchantCommissionRate?: number;
    merchantCommissionRateAmount?: number;
    paymentStatus?: string;
    token?: string;
    callbackUrl?: string;
    itemTransactions?: Array<{
      itemId: string;
      paymentTransactionId: string;
      transactionStatus: number;
      price: number;
      paidPrice: number;
    }>;
  }

  class Iyzipay {
    constructor(config: IyzipayConfig);

    checkoutFormInitialize: {
      create(
        request: CheckoutFormInitializeRequest,
        callback: (err: Error | null, result: CheckoutFormResult) => void
      ): void;
    };

    checkoutForm: {
      retrieve(
        request: CheckoutFormRetrieveRequest,
        callback: (err: Error | null, result: PaymentResult) => void
      ): void;
    };

    static LOCALE: {
      TR: string;
      EN: string;
    };

    static CURRENCY: {
      TRY: string;
      EUR: string;
      USD: string;
      GBP: string;
    };

    static PAYMENT_GROUP: {
      PRODUCT: string;
      LISTING: string;
      SUBSCRIPTION: string;
    };

    static BASKET_ITEM_TYPE: {
      PHYSICAL: string;
      VIRTUAL: string;
    };
  }

  export = Iyzipay;
}
