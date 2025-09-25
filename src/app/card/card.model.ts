export type CardItem = {
  id: string;
  limit: number;
  ownerName: string;
  status: CardStatus;
  expirationDate: Date;
}

export enum CardStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  BLOCKED = 'BLOCKED'
}
