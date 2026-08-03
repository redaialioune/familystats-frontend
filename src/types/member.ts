export interface Member {
  id: number;
  userId: number;
  firstName: string;
  familyName: string;
  born: Date;
  behaviour: number;
  createdAt: Date;
}

export interface MemberPostRequest {
  firstName: string;
  familyName: string;
  born: Date;
}