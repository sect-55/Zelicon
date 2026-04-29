export interface DownloadTokenPayload {
  iconId: string;
  userId: string;
  expires: number;
}

export interface CheckoutSession {
  url: string;
}

export interface VerifyTweetResponse {
  ok: boolean;
  unlockAt: number;
  error?: string;
}

export type AccessTier = 'none' | 'free' | 'shared' | 'paid';
