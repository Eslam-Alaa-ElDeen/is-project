
export enum logEnumStatus{
    success="success",
    failed="failed"
}

export interface Ilogs{
    logDate?:Date;
    email?:string;
    status?:logEnumStatus;
}

